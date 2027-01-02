beforeEach(() => {
  vi.resetModules()
  vi.stubEnv('DATABASE_ENABLED', undefined)
  vi.stubEnv('DATABASE_URL', undefined)
  vi.stubEnv('NEXT_PUBLIC_APP_URL', undefined)
})

afterEach(() => {
  vi.unstubAllEnvs()
})

it('loads the Next.js configuration without external services', async () => {
  await import('@/next.config')
  const { clientEnv } = await import('./client')
  const { serverEnv } = await import('./server')

  expect(clientEnv.NEXT_PUBLIC_APP_URL).toBeUndefined()
  expect(serverEnv.DATABASE_ENABLED).toBe(false)
  expect(serverEnv.DATABASE_URL).toBeUndefined()
})

it.each(['', 'false'])('ignores a stale connection string when PostgreSQL is disabled (%j)', async (flag) => {
  vi.stubEnv('DATABASE_ENABLED', flag)
  vi.stubEnv('DATABASE_URL', 'unused')
  const { serverEnv } = await import('./server')

  expect(serverEnv.DATABASE_ENABLED).toBe(false)
  expect(serverEnv.DATABASE_URL).toBeUndefined()
})

it.each(['yes', 'TRUE', '0'])('rejects unsupported PostgreSQL activation flags (%j)', async (flag) => {
  vi.stubEnv('DATABASE_ENABLED', flag)
  await expect(import('./server')).rejects.toThrow('DATABASE_ENABLED must be true or false.')
})

it.each([undefined, '', 'postgres:missing-host', 'https://user:private@example.test/db'])(
  'blocks an incomplete PostgreSQL configuration without logging the value (case %#)',
  async (url) => {
    const logError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.stubEnv('DATABASE_ENABLED', 'true')
    vi.stubEnv('DATABASE_URL', url)

    await expect(import('@/next.config')).rejects.toThrow(
      new Error('DATABASE_URL must be a PostgreSQL URL when DATABASE_ENABLED is true.'),
    )
    expect(logError).not.toHaveBeenCalled()
  },
)

it.each(['postgres', 'postgresql'])('accepts a %s URL without opening a connection', async (protocol) => {
  const url = `${protocol}://localhost:5432/starter`
  vi.stubEnv('DATABASE_ENABLED', 'true')
  vi.stubEnv('DATABASE_URL', url)
  const { serverEnv } = await import('./server')

  expect(serverEnv.DATABASE_ENABLED).toBe(true)
  expect(serverEnv.DATABASE_URL).toBe(url)
})

it.each(['invalid', 'ftp://example.test', 'https://user:private@example.test'])(
  'rejects invalid public URLs without printing credentials (case %#)',
  async (url) => {
    const logError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.stubEnv('NEXT_PUBLIC_APP_URL', url)
    await expect(import('@/next.config')).rejects.toThrow(
      new Error('NEXT_PUBLIC_APP_URL must be an HTTP(S) URL without credentials.'),
    )
    expect(logError).not.toHaveBeenCalled()
  },
)
