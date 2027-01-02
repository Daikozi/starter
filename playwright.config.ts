import { defineConfig } from '@playwright/test'

// The check script invokes Playwright directly after building Next.js.
const useProductionBuild = Boolean(process.env.CI) || process.env.npm_lifecycle_event === 'check'
const port = useProductionBuild ? 3100 : 3000
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './e2e',
  forbidOnly: useProductionBuild,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    browserName: 'chromium',
    baseURL,
    trace: {
      mode: 'retain-on-failure',
      screenshots: false,
      snapshots: false,
      sources: false,
      attachments: false,
    },
  },
  webServer: {
    command: `pnpm ${useProductionBuild ? 'start' : 'dev'} --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !useProductionBuild,
    timeout: 120_000,
  },
})
