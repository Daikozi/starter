import { expect, test } from '@playwright/test'

import { expectAccessible } from './accessibility'

test.beforeEach(async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.ok()).toBe(true)
  await expect(page.getByRole('main')).toBeVisible()
})

test('shows the welcome message in the main content', async ({ page }) => {
  const main = page.getByRole('main')
  await expect(main.getByText('Hello world!', { exact: true })).toBeVisible()
})

test('home page has no detectable accessibility violations', { tag: '@a11y' }, async ({ page }) => {
  await expectAccessible(page)
})
