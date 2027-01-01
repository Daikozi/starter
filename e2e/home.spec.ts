import { expect, test } from '@playwright/test'

test('shows the welcome message in the main content', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.ok()).toBe(true)

  const main = page.getByRole('main')
  await expect(main).toBeVisible()
  await expect(main.getByText('Hello world!', { exact: true })).toBeVisible()
})
