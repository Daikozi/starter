// This module must work before pnpm installs any dependencies.
export const getVersionErrors = (engines, { node, npm, userAgent }) => {
  const pnpm = userAgent?.split(' ')[0].replace(/^pnpm\//, '')
  const errors = []
  for (const [tool, version] of Object.entries({ node, pnpm, npm })) {
    if (version !== engines[tool]) {
      errors.push(`Expected ${tool} ${engines[tool]}, found ${version || 'no matching executable'}.`)
    }
  }
  return errors
}
