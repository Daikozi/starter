import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import process from 'node:process'
import { URL } from 'node:url'

import { getVersionErrors } from './tool-versions.js'

const { engines } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

let npm
try {
  npm = execSync('npm --version', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000 }).trim()
} catch {
  // Report missing npm with the other version mismatches.
}

const errors = getVersionErrors(engines, {
  node: process.versions.node,
  npm,
  userAgent: process.env.npm_config_user_agent,
})
if (errors.length) {
  process.stderr.write(`${errors.join('\n')}\n`)
  process.stderr.write('Use the versions in package.json and run project commands with pnpm.\n')
  process.exitCode = 1
}
