afterEach(() => {
  vi.unstubAllEnvs()
})

it.each(['http://localhost:3000', 'https://example.test'])(
  'exposes only the public URL %s in the browser',
  async (url) => {
    vi.resetModules()
    vi.stubEnv('NEXT_PUBLIC_APP_URL', url)
    vi.stubEnv('DATABASE_ENABLED', 'true')
    vi.stubEnv('DATABASE_URL', 'postgres://localhost/starter')

    const { clientEnv } = await import('./client')
    const { serverEnv } = await import('./server')

    expect(clientEnv.NEXT_PUBLIC_APP_URL).toBe(url)
    expect(Object.keys(clientEnv)).toEqual(['NEXT_PUBLIC_APP_URL'])
    expect(Object.keys(serverEnv)).toEqual([])
    expect(() => serverEnv.DATABASE_URL).toThrow(/server-side environment variable/)
  },
)
