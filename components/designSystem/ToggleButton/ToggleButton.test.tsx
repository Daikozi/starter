import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Default, Disabled } from './ToggleButton.stories'

it.each(['{Enter}', '[Space]'])('toggles notifications with %s', async (key) => {
  const user = userEvent.setup()
  await Default.run()

  const button = screen.getByRole('button', { name: 'Notifications' })
  expect(button).toHaveAttribute('aria-pressed', 'false')
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard(key)
  expect(button).toHaveAttribute('aria-pressed', 'true')
})

it('prevents interaction when disabled', async () => {
  const user = userEvent.setup()
  await Disabled.run()
  const button = screen.getByRole('button', { name: 'Notifications' })
  expect(button).toBeDisabled()
  await user.click(button)
  expect(button).toHaveAttribute('aria-pressed', 'false')
})
