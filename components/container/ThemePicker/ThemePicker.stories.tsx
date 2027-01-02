import preview from '@/.storybook/preview'
import { themeKey } from '@/.storybook/theme'
import { expect } from 'storybook/test'

import { ThemePicker } from './ThemePicker'
import { themePickerContent } from './ThemePicker.content'

const { options } = themePickerContent

const meta = preview.meta({
  title: 'Container/ThemePicker',
  component: ThemePicker,
  parameters: { layout: 'centered', docs: { story: { inline: false } } },
})

export const Default = meta.story({
  parameters: { docs: { story: { inline: true } } },
})

export const System = meta.story({
  globals: { theme: 'system' },
  play: async ({ canvas, canvasElement }) => {
    const root = canvasElement.ownerDocument.documentElement
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    await expect(canvas.getByRole('radio', { name: options.system })).toBeChecked()
    await expect(root).toHaveClass(prefersDark ? 'dark' : 'light')
  },
})

export const SavedDark = meta.story({
  globals: { theme: 'dark' },
  beforeEach: ({ id }) => {
    localStorage.setItem(themeKey(id), 'dark')
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('radio', { name: options.dark })).toBeChecked()
    await expect(canvasElement.ownerDocument.documentElement).toHaveClass('dark')
  },
})

export const Keyboard = meta.story({
  // Keep the keyboard demo from moving focus when the Docs page opens.
  tags: ['!autodocs'],
  globals: { theme: 'system' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const root = canvasElement.ownerDocument.documentElement
    canvas.getByRole('radio', { name: options.system }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: options.light })).toBeChecked()
    await expect(root).toHaveClass('light')
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: options.dark })).toBeChecked()
    await expect(root).toHaveClass('dark')
  },
})
