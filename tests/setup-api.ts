import { server } from './mocks/server'

const unexpected: string[] = []

beforeAll(() => {
  server.listen({
    onUnhandledFrame({ frame }) {
      const { data } = frame
      let target = frame.protocol
      if (data && typeof data === 'object' && 'request' in data && data.request instanceof Request) {
        const url = new URL(data.request.url)
        target = `${data.request.method} ${url.origin}${url.pathname}`
      }
      unexpected.push(target)
      throw new Error(`Unhandled request: ${target}`)
    },
  })
})

afterEach(() => {
  server.resetHandlers()
  // A component may have caught the rejected fetch and shown its fallback UI.
  if (unexpected.length) throw new Error(`Unhandled requests: ${unexpected.splice(0).join(', ')}`)
})

afterAll(() => server.close())
