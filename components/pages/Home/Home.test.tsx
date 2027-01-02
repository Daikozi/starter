import { screen, within } from '@testing-library/react'

import { Default } from './Home.stories'

it('displays the greeting in the main content', async () => {
  await Default.run()

  const main = screen.getByRole('main')
  expect(main).toBeVisible()
  expect(within(main).getByRole('heading', { level: 1, name: 'Hello world!' })).toBeVisible()
  expect(within(main).getByRole('radio', { name: 'System' })).toBeChecked()
})
