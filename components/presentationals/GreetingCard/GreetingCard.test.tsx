import { greeting } from '@/tests/mocks/greeting'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Idle, Loading, NetworkError, Success } from './GreetingCard.stories'

it('offers to load a greeting', async () => {
  await Idle.run()
  expect(screen.getByRole('status')).toHaveTextContent('A postcard for you')
  expect(screen.getByRole('button', { name: 'Load greeting' })).toBeEnabled()
})

it('disables the button while loading', async () => {
  await Loading.run()
  expect(screen.getByRole('status')).toHaveTextContent('Loading…')
  expect(screen.getByRole('button')).toBeDisabled()
})

it('announces the greeting', async () => {
  await Success.run()
  expect(screen.getByRole('status')).toHaveTextContent(greeting.message)
})

it('lets the user retry a failed request', async () => {
  const user = userEvent.setup()
  await NetworkError.run()
  expect(screen.getByRole('status')).toHaveTextContent('Greeting unavailable')
  await user.click(screen.getByRole('button', { name: 'Try again' }))
  expect(NetworkError.composed.args.onLoad).toHaveBeenCalledOnce()
})
