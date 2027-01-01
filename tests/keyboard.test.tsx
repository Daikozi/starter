import { useState } from 'react'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const NotificationToggle = () => {
  const [enabled, setEnabled] = useState(false)

  return (
    <button type="button" aria-pressed={enabled} onClick={() => setEnabled((value) => !value)}>
      Notifications
    </button>
  )
}

it.each(['{Enter}', '[Space]'])('toggles notifications with %s', async (key) => {
  const user = userEvent.setup()
  render(<NotificationToggle />)

  const button = screen.getByRole('button', { name: 'Notifications' })
  expect(button).toHaveAttribute('aria-pressed', 'false')
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard(key)
  expect(button).toHaveAttribute('aria-pressed', 'true')
})
