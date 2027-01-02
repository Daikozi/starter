import { spawnSync } from 'node:child_process'
import { devNull } from 'node:os'
import process from 'node:process'
import { URL } from 'node:url'

import './check-env.js'

const fail = (hint) => {
  process.stderr.write(`[error] ${hint}\n`)
  process.exitCode = 1
}

const checkPostgres = (connectionString) => {
  const { hostname, port } = new URL(connectionString)
  const host = hostname.replace(/^\[|\]$/g, '')
  // Only test readiness. Keep the connection string and credentials out of the child process.
  const { error, status } = spawnSync('pg_isready', ['-q', '-h', host, '-p', port || '5432', '-t', '3'], {
    env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, PGPASSFILE: devNull },
    stdio: 'ignore',
    timeout: 5000,
  })

  if (error?.code === 'ENOENT') {
    fail('Install the PostgreSQL client tools and put pg_isready on PATH.')
  } else if (status === 1) {
    fail('PostgreSQL is rejecting connections. Wait for startup to finish and check the server logs.')
  } else if (status === 3) {
    fail('PostgreSQL could not be checked. Verify the host and port in DATABASE_URL.')
  } else if (status !== 0) {
    fail('PostgreSQL did not respond. Start the service and check the host and port in DATABASE_URL.')
  } else {
    process.stdout.write('[ok] PostgreSQL accepts connections.\n')
  }
}

const missingDependencies = 'Missing dependencies. Run pnpm install --frozen-lockfile.'

const doctor = async () => {
  process.stdout.write('[ok] Node.js, npm and pnpm match package.json.\n')

  try {
    const { default: nextEnv } = await import('@next/env')
    nextEnv.loadEnvConfig(process.cwd(), process.env.NODE_ENV !== 'production', {
      info: () => undefined,
      error: () => {
        throw new Error('Cannot load environment files.')
      },
    })
  } catch (error) {
    fail(
      error.code === 'ERR_MODULE_NOT_FOUND'
        ? missingDependencies
        : 'Check read permissions and variable references in your .env files.',
    )
    return
  }

  // Import after Next.js has applied its .env file precedence.
  const [client, server] = await Promise.allSettled([import('../env/client.ts'), import('../env/server.ts')])
  if (
    [client, server].some((result) => result.status === 'rejected' && result.reason?.code === 'ERR_MODULE_NOT_FOUND')
  ) {
    fail(missingDependencies)
    return
  }
  if (client.status === 'rejected') {
    fail('Set NEXT_PUBLIC_APP_URL to an HTTP(S) URL without credentials or leave it empty.')
  }
  if (server.status === 'rejected') {
    fail(
      process.env.DATABASE_ENABLED === 'true'
        ? 'Set DATABASE_URL to a postgres:// or postgresql:// URL with a host.'
        : 'Set DATABASE_ENABLED to true or false.',
    )
  }
  if (client.status === 'rejected' || server.status === 'rejected') return

  process.stdout.write('[ok] Environment variables are valid.\n')
  const { DATABASE_ENABLED, DATABASE_URL } = server.value.serverEnv
  if (DATABASE_ENABLED) checkPostgres(DATABASE_URL)
  else process.stdout.write('[skip] PostgreSQL is disabled.\n')
}

// The shared preinstall check runs even if the project dependencies are missing.
if (!process.exitCode) await doctor()
