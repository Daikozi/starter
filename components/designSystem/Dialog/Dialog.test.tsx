import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Default, Open } from './Dialog.stories'

const expectDecorativeIcon = (element: HTMLElement, size: number) => {
  const icon = element.querySelector('svg')
  expect(icon).toBeVisible()
  expect(icon).toHaveAttribute('aria-hidden', 'true')
  expect(icon).toHaveAttribute('width', String(size))
  expect(icon).toHaveAttribute('height', String(size))
}

it('hides the icons from assistive technology and names the close button', async () => {
  await Open.run()
  const dialog = within(screen.getByRole('dialog', { name: 'Keyboard navigation' }))
  const dismiss = dialog.getByRole('button', { name: 'Close dialog' })
  expect(dismiss.textContent).toBe('')
  expectDecorativeIcon(dismiss, 20)
  for (const term of dialog.getAllByRole('term')) expectDecorativeIcon(term, 16)
})

it('opens with Space and restores focus to the trigger on Escape', async () => {
  const user = userEvent.setup()
  await Default.run()
  const trigger = screen.getByRole('button', { name: 'Keyboard shortcuts' })
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard('[Space]')
  expect(screen.getByRole('dialog', { name: 'Keyboard navigation' })).toBeVisible()
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await waitFor(() => expect(trigger).toHaveFocus())
})

it.each([
  { label: 'Close dialog', tab: false },
  { label: 'Got it', tab: true },
])('returns focus after activating "$label" from the keyboard', async ({ label, tab }) => {
  const user = userEvent.setup()
  await Open.run()
  const dialog = screen.getByRole('dialog')
  if (tab) await user.tab()
  expect(within(dialog).getByRole('button', { name: label })).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await waitFor(() => expect(screen.getByRole('button', { name: 'Keyboard shortcuts' })).toHaveFocus())
})
