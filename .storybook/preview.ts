import '@/app/globals.css'
import { themePickerContent } from '@/components/container/ThemePicker/ThemePicker.content'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/nextjs-vite'

import './preview.css'
import { SyncTheme, ThemedDocsContainer, resetTheme, withTheme } from './theme'

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: themePickerContent.label,
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: Object.entries(themePickerContent.options).map(([value, title]) => ({ value, title })),
      },
    },
  },
  // Run automated accessibility checks in Chromium. jsdom has no layout or canvas.
  initialGlobals: { theme: 'system', a11y: { manual: 'jsdom' in globalThis } },
  decorators: [SyncTheme, withTheme],
  beforeEach: resetTheme,
  parameters: {
    a11y: { test: 'error' },
    backgrounds: { disable: true },
    docs: { container: ThemedDocsContainer },
    nextjs: { appDirectory: true },
  },
})
