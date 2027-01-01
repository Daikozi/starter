import { engines } from '@/package.json'
import { getVersionErrors } from '@/scripts/tool-versions.js'
import { describe, expect, it } from 'vitest'

const versions = {
  node: engines.node,
  npm: engines.npm,
  userAgent: `pnpm/${engines.pnpm} npm/? node/v${engines.node} linux x64`,
}

describe('tool versions', () => {
  it('accepts the versions pinned in package.json', () => {
    expect(getVersionErrors(engines, versions)).toEqual([])
  })

  it.each([
    ['node', { node: '0.0.0' }],
    ['npm', { npm: '0.0.0' }],
    ['pnpm', { userAgent: 'pnpm/0.0.0' }],
  ] as const)('rejects a mismatched %s version', (tool, change) => {
    expect(getVersionErrors(engines, { ...versions, ...change })).toEqual([
      `Expected ${tool} ${engines[tool]}, found 0.0.0.`,
    ])
  })

  it('rejects another package manager even with the expected version number', () => {
    expect(getVersionErrors(engines, { ...versions, userAgent: `npm/${engines.pnpm}` })).toEqual([
      `Expected pnpm ${engines.pnpm}, found npm/${engines.pnpm}.`,
    ])
  })

  it('reports all missing tools at once', () => {
    expect(getVersionErrors(engines, { ...versions, userAgent: undefined, npm: undefined })).toEqual([
      `Expected pnpm ${engines.pnpm}, found no matching executable.`,
      `Expected npm ${engines.npm}, found no matching executable.`,
    ])
  })
})
