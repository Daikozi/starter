import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { storybookNextJsPlugin } from '@storybook/nextjs-vite/vite-plugin'
import { playwright } from '@vitest/browser-playwright'
import { configDefaults, defineConfig } from 'vitest/config'

process.env.TZ = 'UTC'

const exclude = [
  ...configDefaults.exclude,
  '**/{.next,.next-e2e,dist,build,out,coverage,storybook-static,generated}/**',
  '**/{e2e,browser,playwright-report,test-results}/**',
  '**/*.{e2e,browser,generated}.*',
]

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcovonly', 'cobertura'],
      include: ['**/*.?(c|m)[jt]s?(x)'],
      exclude: [
        ...exclude,
        '{scripts,public,.storybook}/**',
        '**/{tests,__tests__,__mocks__,__fixtures__}/**',
        '**/*.{test,spec,stories,config}.*',
        '**/*.d.?(c|m)ts',
      ],
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'server',
          environment: 'node',
          setupFiles: ['./tests/setup-api.ts'],
          include: ['**/*.{test,spec}.?(c|m)[jt]s', '**/*.server.{test,spec}.?(c|m)[jt]sx'],
          exclude: [...exclude, '**/*.client.{test,spec}.*'],
        },
      },
      {
        extends: true,
        plugins: [storybookNextJsPlugin()],
        // Let Vite resolve Next.js React aliases inside these ESM dependencies.
        ssr: {
          noExternal: [
            /\/node_modules\/(?:@?storybook|vite-plugin-storybook-nextjs|@radix-ui)\//,
            '@mdx-js/react',
            'lucide-react',
            'next-intl',
            'use-intl',
            'next-themes',
          ],
        },
        test: {
          name: 'client',
          environment: 'jsdom',
          include: ['**/*.{test,spec}.?(c|m)[jt]sx', '**/*.client.{test,spec}.?(c|m)[jt]s'],
          exclude: [...exclude, '**/*.server.{test,spec}.*'],
          setupFiles: ['./tests/setup-api.ts', './tests/setup-dom.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['i18n/dates.test.ts'],
          browser: {
            enabled: true,
            headless: true,
            // Repeat the server assertions outside UTC to catch implicit local dates.
            provider: playwright({ contextOptions: { timezoneId: 'Asia/Tokyo' } }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
      {
        extends: true,
        plugins: [storybookTest()],
        // Prebundle the preview imports so Vite does not reload Chromium during the first run.
        optimizeDeps: {
          include: [
            '@storybook/addon-a11y',
            '@storybook/addon-docs/blocks',
            '@storybook/nextjs-vite',
            'next-intl',
            'next-intl/navigation',
            'next-intl/routing',
            'next-themes',
            'storybook/internal/core-events',
            'storybook/theming',
          ],
        },
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
