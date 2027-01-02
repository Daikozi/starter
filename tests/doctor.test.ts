import { engines } from '@/package.json'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const doctor = resolve('scripts/doctor.js')
const marker = 'private-test-value'
const enabled = `DATABASE_ENABLED=true\nDATABASE_URL=postgresql://user:${marker}@localhost:5433/starter`

const runDoctor = (file = '', overrides: Record<string, string> = {}, postgresStatus?: number) => {
  const cwd = mkdtempSync(join(tmpdir(), 'starter-doctor-'))
  onTestFinished(() => rmSync(cwd, { recursive: true, force: true }))
  if (file) writeFileSync(join(cwd, '.env.local'), file)

  // Isolate CLI tests from local version managers and running databases.
  const windows = process.platform === 'win32'
  writeFileSync(
    join(cwd, windows ? 'npm.cmd' : 'npm'),
    windows ? `@echo ${engines.npm}\r\n` : `#!/bin/sh\necho ${engines.npm}\n`,
    { mode: 0o755 },
  )
  if (postgresStatus !== undefined) {
    writeFileSync(
      join(cwd, 'pg_isready'),
      `#!/bin/sh
test "$*" = "-q -h localhost -p 5433 -t 3" || exit 99
test -z "$DATABASE_URL$PGPASSWORD" || exit 99
echo "${marker}" >&2
exit ${postgresStatus}
`,
      { mode: 0o755 },
    )
  }

  const files = readdirSync(cwd)
  const { status, stdout, stderr } = spawnSync(process.execPath, [doctor], {
    cwd,
    env: {
      PATH: cwd,
      SystemRoot: process.env.SystemRoot,
      NODE_ENV: 'development',
      npm_config_user_agent: `pnpm/${engines.pnpm}`,
      ...overrides,
    },
    encoding: 'utf8',
    timeout: 8000,
  })
  expect(readdirSync(cwd)).toEqual(files)
  expect(stdout + stderr).not.toContain(marker)
  return { status, stdout, stderr }
}

it('succeeds without an env file or PostgreSQL tools', () => {
  const result = runDoctor()
  expect(result.status).toBe(0)
  expect(result.stdout).toContain('PostgreSQL is disabled')
  expect(result.stderr).toBe('')
})

it('respects shell overrides and ignores an inactive database', () => {
  const result = runDoctor(enabled, { DATABASE_ENABLED: 'false' })
  expect(result.status).toBe(0)
  expect(result.stdout).toContain('PostgreSQL is disabled')
})

it('reports an incompatible toolchain before loading the environment', () => {
  const result = runDoctor('', { npm_config_user_agent: 'pnpm/0.0.0' })
  expect(result.status).toBe(1)
  expect(result.stderr).toContain(`Expected pnpm ${engines.pnpm}`)
  expect(result.stderr).toContain('package.json')
})

it('does not echo unexpected text from the package manager', () => {
  const result = runDoctor('', { npm_config_user_agent: marker })
  expect(result.status).toBe(1)
  expect(result.stderr).toContain('Expected pnpm')
})

it.each([
  [`NEXT_PUBLIC_APP_URL=https://user:${marker}@example.test`, 'Set NEXT_PUBLIC_APP_URL'],
  ['DATABASE_ENABLED=yes', 'Set DATABASE_ENABLED'],
  ['DATABASE_ENABLED=true', 'Set DATABASE_URL'],
  [`DATABASE_ENABLED=true\nDATABASE_URL=${marker}`, 'Set DATABASE_URL'],
  [enabled, 'Install the PostgreSQL client tools'],
])('returns a corrective hint without printing the input (case %#)', (file, hint) => {
  const result = runDoctor(file)
  expect(result.status).toBe(1)
  expect(result.stderr).toContain(hint)
})

it.skipIf(process.platform === 'win32').each([
  [0, 'accepts connections'],
  [1, 'Wait for startup'],
  [2, 'Start the service'],
  [3, 'Verify the host and port'],
] as const)('handles pg_isready status %i without passing credentials', (code, hint) => {
  const result = runDoctor(enabled, { PGPASSWORD: marker }, code)
  expect(result.status).toBe(code === 0 ? 0 : 1)
  expect(result.stdout + result.stderr).toContain(hint)
})
