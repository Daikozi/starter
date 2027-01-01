import { Greeting, greeting } from '@/tests/mocks/greeting'
import { greetingNetworkError, greetingSuccess, greetingUrl } from '@/tests/mocks/handlers'
import { server } from '@/tests/mocks/server'
import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Default, NetworkError } from './GreetingPanel.stories'

const loadGreeting = async () => {
  const response = await fetch(greetingUrl)
  if (!response.ok) throw new Error('Request failed')
  const data = (await response.json()) as Greeting
  return data.message
}

it('loads the greeting on request', async () => {
  const user = userEvent.setup()
  await Default.run()
  await user.click(screen.getByRole('button', { name: 'Load greeting' }))
  expect(await screen.findByText(greeting.message)).toBeVisible()
})

it('offers a retry when loading fails', async () => {
  const user = userEvent.setup()
  await NetworkError.run()
  await user.click(screen.getByRole('button', { name: 'Load greeting' }))
  expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible()
})

it('retries the request when the network recovers', async () => {
  const user = userEvent.setup()
  server.use(greetingNetworkError)
  await Default.run({ args: { loadGreeting } })
  await user.click(screen.getByRole('button', { name: 'Load greeting' }))
  expect(await screen.findByText('Greeting unavailable')).toBeVisible()

  server.use(greetingSuccess())
  // Check the pending state synchronously before the mocked response resolves.
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(screen.getByRole('status')).toHaveTextContent('Loading…')
  expect(screen.getByRole('button')).toBeDisabled()
  expect(await screen.findByText(greeting.message)).toBeVisible()
})
