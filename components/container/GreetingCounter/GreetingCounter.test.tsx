import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Default, French } from './GreetingCounter.stories'

it.each([
  [Default, 'Say hello', 'No greetings', '1 greeting', '2 greetings'],
  [French, 'Dire bonjour', 'Aucun bonjour', '1 bonjour', '2 bonjours'],
] as const)('counts greetings in %s', async (story, name, zero, one, two) => {
  const user = userEvent.setup()
  await story.run()
  const button = screen.getByRole('button', { name })
  const count = screen.getByRole('status')
  expect(count).toHaveTextContent(zero)
  await user.click(button)
  expect(count).toHaveTextContent(one)
  await user.click(button)
  expect(count).toHaveTextContent(two)
})
