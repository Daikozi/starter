import { greeting } from './mocks/greeting'
import { greetingNetworkError, greetingUrl } from './mocks/handlers'
import { server } from './mocks/server'

it('rejects the request when the network is unavailable', async () => {
  server.use(greetingNetworkError)
  await expect(fetch(greetingUrl)).rejects.toThrow()
})

it('returns the default greeting without a live API', async () => {
  const response = await fetch(greetingUrl)
  expect(response.status).toBe(200)
  await expect(response.json()).resolves.toEqual(greeting)
})
