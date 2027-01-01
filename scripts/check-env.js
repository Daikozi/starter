import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { URL } from 'node:url'

const { engines } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

const check = (tool, version) => {
  if (version === engines[tool]) return
  process.stderr.write(`Expected ${tool} ${engines[tool]}, found ${version || 'no matching executable'}.\n`)
  process.exitCode = 1
}

check('node', process.versions.node)
const manager = process.env.npm_config_user_agent?.split(' ')[0]
check('pnpm', manager?.replace(/^pnpm\//, ''))

let npm
try {
  npm = execSync('npm --version', { encoding: 'utf8' }).trim()
} catch {
  // Report missing npm with the other version mismatches.
}
check('npm', npm)

if (process.exitCode) {
  process.stderr.write('Use the versions in package.json and run project commands with pnpm.\n')
}
