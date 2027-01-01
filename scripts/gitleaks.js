import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const version = '8.30.1'
const platform = process.platform === 'win32' ? 'windows' : process.platform
const target = `${platform}_${process.arch}`
const directory = join('node_modules', '.cache', 'gitleaks', version, target)
const binary = platform === 'windows' ? 'gitleaks.exe' : 'gitleaks'
const executable = join(directory, binary)

// SHA-256 of the official release archives, checked before extraction.
const checksums = {
  darwin_arm64: 'b40ab0ae55c505963e365f271a8d3846efbc170aa17f2607f13df610a9aeb6a5',
  darwin_x64: 'dfe101a4db2255fc85120ac7f3d25e4342c3c20cf749f2c20a18081af1952709',
  linux_arm64: 'e4a487ee7ccd7d3a7f7ec08657610aa3606637dab924210b3aee62570fb4b080',
  linux_x64: '551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb',
  windows_arm64: 'b95f5e4f5c425cedca7ee203d9afd29597e692c4924a12ed42f970537c72cc0f',
  windows_x64: 'd29144deff3a68aa93ced33dddf84b7fdc26070add4aa0f4513094c8332afc4e',
}

const install = async () => {
  if (!checksums[target]) throw new Error(`Unsupported Gitleaks target: ${target}`)
  const archive = `gitleaks_${version}_${target}.${platform === 'windows' ? 'zip' : 'tar.gz'}`
  const response = await globalThis.fetch(
    `https://github.com/gitleaks/gitleaks/releases/download/v${version}/${archive}`,
  )
  if (!response.ok) throw new Error(`Gitleaks download failed (HTTP ${response.status})`)
  const input = new Uint8Array(await response.arrayBuffer())
  if (createHash('sha256').update(input).digest('hex') !== checksums[target]) {
    throw new Error('Gitleaks archive checksum mismatch')
  }
  mkdirSync(directory, { recursive: true })
  execFileSync('tar', [platform === 'windows' ? '-xf' : '-xzf', '-', '-C', directory, binary], { input })
  execFileSync(executable, ['version'], { stdio: 'inherit' })
}

const scan = (...args) => {
  // Never forward raw scanner output, even on a parsing error.
  const { status, stdout, stderr } = spawnSync(
    executable,
    [
      'git',
      '--redact=100',
      '--no-banner',
      '--log-level=error',
      '--exit-code=42',
      '--report-format=json',
      '--report-path=-',
      ...args,
    ],
    { encoding: 'utf8' },
  )
  // Gitleaks can return zero when its underlying git log command failed.
  if (status === 0 && !stderr) return
  if (status === 42) {
    let findings
    try {
      findings = JSON.parse(stdout)
    } catch {
      throw new Error('Potential secret detected. Cannot read the redacted report.')
    }
    for (const { File, StartLine, RuleID, Commit } of findings) {
      const location = Commit ? `${Commit.slice(0, 8)}:${File}` : File
      process.stderr.write(`${location}:${StartLine} (${RuleID})\n`)
    }
    throw new Error('Potential secret detected. Remove it from the index and all outgoing commits.')
  }
  throw new Error('Scan failed. Run pnpm secrets:install and check your Git history.')
}

const isZero = (sha) => /^0+$/.test(sha)
const scanRange = (base, head) => {
  if (![base, head].every((sha) => /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(sha))) {
    throw new Error('Expected Git object IDs for the secret scan.')
  }
  if (isZero(head)) return // Deleting a ref sends no commits.
  if (execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() === 'true') {
    throw new Error('Incomplete history. Run git fetch --unshallow before scanning.')
  }
  // For a new ref or an unknown remote tip, scan all reachable history.
  const knownBase = !isZero(base) && spawnSync('git', ['cat-file', '-e', `${base}^{commit}`]).status === 0
  const range = knownBase ? `${base}..${head}` : head
  scan(`--log-opts=--full-history --diff-merges=first-parent ${range} --`)
}

const [mode, base, head] = process.argv.slice(2)
try {
  switch (mode) {
    case 'install':
      await install()
      break
    case 'staged':
      scan('--staged')
      break
    case 'push':
      for (const line of readFileSync(0, 'utf8').split('\n').filter(Boolean)) {
        const [, local, , remote] = line.split(' ')
        scanRange(remote, local)
      }
      break
    case 'range':
      scanRange(base, head)
      break
    default:
      throw new Error('Expected install, staged, push or range.')
  }
} catch (error) {
  process.stderr.write(`Gitleaks: ${error.message}\n`)
  process.exitCode = 1
}
