import { screen, within } from '@testing-library/react'

import { homeContent } from './Home.content'
import { Default, French } from './Home.stories'

it('displays the greeting in the main content', async () => {
  await Default.run()

  const main = screen.getByRole('main')
  expect(main).toBeVisible()
  expect(within(main).getByRole('heading', { level: 1, name: 'Hello world!' })).toBeVisible()
  expect(within(main).getByRole('radio', { name: 'System' })).toBeChecked()
})

it('uses the default French name when the English catalog omits it', async () => {
  await Default.run()
  expect(homeContent.en).not.toHaveProperty('fr')
  expect(screen.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr')
})

it('renders French server and client messages together', async () => {
  await French.run()
  expect(screen.getByRole('heading', { name: 'Bonjour le monde !' })).toBeVisible()
  expect(screen.getByRole('radio', { name: 'Système' })).toBeChecked()
  expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en')
})
