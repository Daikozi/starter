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
    setupFiles: ['./tests/setup-api.ts'],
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
          include: ['**/*.{test,spec}.?(c|m)[jt]s', '**/*.server.{test,spec}.?(c|m)[jt]sx'],
          exclude: [...exclude, '**/*.client.{test,spec}.*'],
        },
      },
      {
        extends: true,
        test: {
          name: 'client',
          environment: 'jsdom',
          include: ['**/*.{test,spec}.?(c|m)[jt]sx', '**/*.client.{test,spec}.?(c|m)[jt]s'],
          exclude: [...exclude, '**/*.server.{test,spec}.*'],
          setupFiles: ['./tests/setup-dom.ts'],
        },
      },
    ],
  },
})
