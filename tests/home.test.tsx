import Home from '@/app/page'
import { render, screen } from '@testing-library/react'

it('displays the greeting in the main content', () => {
  render(<Home />)

  const main = screen.getByRole('main')
  expect(main).toBeVisible()
  expect(main).toHaveTextContent('Hello world!')
})
