import { screen } from '@testing-library/react'

import { Default } from './Home.stories'

it('displays the greeting in the main content', async () => {
  await Default.run()

  const main = screen.getByRole('main')
  expect(main).toBeVisible()
  expect(main).toHaveTextContent('Hello world!')
})
