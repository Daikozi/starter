import { screen } from '@testing-library/react'

import { Keyboard, SavedDark, System } from './ThemePicker.stories'

it('starts with the system preference', async () => {
  await System.run()
  expect(screen.getByRole('group', { name: 'Theme' })).toBeEnabled()
})

it('restores a saved preference on first render', async () => {
  await SavedDark.run()
  expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked()
})

it('moves focus with the selected theme', async () => {
  await Keyboard.run()
  expect(screen.getByRole('radio', { name: 'Dark' })).toHaveFocus()
})
