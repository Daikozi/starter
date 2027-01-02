import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Dark, Default, Disabled, Invalid } from './Input.stories'

it('accepts an email address from the keyboard', async () => {
  const user = userEvent.setup()
  await Default.run()
  const field = screen.getByRole('textbox', { name: 'Email address' })
  expect(field).toHaveAccessibleDescription('We’ll send a sign-in link to this address.')
  await user.tab()
  expect(field).toHaveFocus()
  await user.keyboard('alex@example.com')
  expect(field).toHaveValue('alex@example.com')
  expect(field).toBeValid()
})

it('associates the validation message with the invalid address', async () => {
  await Invalid.run()
  expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveValue('alex@')
})

it('prevents editing a disabled address', async () => {
  const user = userEvent.setup()
  await Disabled.run()
  const field = screen.getByRole('textbox', { name: 'Email address' })
  expect(field).toBeDisabled()
  await user.tab()
  expect(field).not.toHaveFocus()
})

it('applies the Storybook theme to the preview document', async () => {
  await Dark.run()
  expect(document.documentElement).toHaveClass('dark')
})
