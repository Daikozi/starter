import { defineConfig } from '@playwright/test'

const isCI = Boolean(process.env.CI)
const port = isCI ? 3100 : 3000
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './e2e',
  forbidOnly: isCI,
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
    command: `pnpm ${isCI ? 'start' : 'dev'} --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
})
