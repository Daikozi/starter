import { HttpHandler, HttpResponse, delay, http } from 'msw'

export type Greeting = { message: string }

export const greetingUrl = 'https://api.example.test/greeting'
export const greeting: Greeting = { message: 'Hello, Alex!' }

export const greetingSuccess = (delayMs = 0): HttpHandler =>
  http.get(greetingUrl, async () => {
    if (delayMs > 0) await delay(delayMs)
    return HttpResponse.json<Greeting>(greeting)
  })

export const greetingNetworkError = http.get(greetingUrl, () => HttpResponse.error())

export const handlers = [greetingSuccess()]
