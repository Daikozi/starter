import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'node',
    exclude: [
      ...configDefaults.exclude,
      '**/{.next,.next-e2e,dist,build,out,coverage,storybook-static,generated}/**',
      '**/{e2e,browser,playwright-report,test-results}/**',
      '**/*.{e2e,browser,generated}.*',
    ],
  },
})
