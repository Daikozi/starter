// This module must work before pnpm installs any dependencies.
const displayVersion = (version) => {
  if (!version) return 'no matching executable'
  return /^(?:(?:npm|yarn|bun)\/)?\d+\.\d+\.\d+$/.test(version) ? version : 'unrecognized version'
}

export const getVersionErrors = (engines, { node, npm, userAgent }) => {
  const pnpm = userAgent?.split(' ')[0].replace(/^pnpm\//, '')
  const errors = []
  for (const [tool, version] of Object.entries({ node, pnpm, npm })) {
    if (version !== engines[tool]) {
      errors.push(`Expected ${tool} ${engines[tool]}, found ${displayVersion(version)}.`)
    }
  }
  return errors
}
