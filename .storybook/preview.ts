import '@/app/globals.css'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/nextjs-vite'

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ['autodocs'],
  // Run automated accessibility checks in Chromium. jsdom has no layout or canvas.
  initialGlobals: { a11y: { manual: 'jsdom' in globalThis } },
  parameters: {
    a11y: { test: 'error' },
    nextjs: { appDirectory: true },
  },
})
