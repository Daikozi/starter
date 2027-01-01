import { defineMain } from '@storybook/nextjs-vite/node'
import tailwindcss from '@tailwindcss/vite'
import { mergeConfig } from 'vite'

export default defineMain({
  framework: '@storybook/nextjs-vite',
  stories: ['../components/**/*.stories.tsx'],
  storySorts: [{ order: ['Pages', 'Container', 'Presentationals', 'Design System'] }],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      resolve: { tsconfigPaths: true },
    }),
})
