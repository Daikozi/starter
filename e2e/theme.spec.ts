import { Page, expect, test } from '@playwright/test'

import { expectAccessible } from './accessibility'

// Hold back the application bundles to check the HTML and inline theme script before hydration.
const openBeforeHydration = async (page: Page, palette: 'light' | 'dark') => {
  const bundles = '**/_next/static/**/*.js*'
  const ready = Promise.withResolvers<undefined>()
  await page.route(bundles, async (route) => {
    await ready.promise
    await route.continue()
  })

  try {
    await page.goto('/', { waitUntil: 'commit' })
    await expect(page.getByRole('heading', { name: 'Hello world!' })).toBeVisible()
    await expect(page.getByRole('radio', { name: 'System' })).toBeDisabled()
    await expect(page.locator('html')).toHaveClass(palette)
    await expect(page.locator('html')).toHaveCSS('color-scheme', palette)
  } finally {
    ready.resolve(undefined)
    await page.unrouteAll({ behavior: 'wait' })
  }
  await expect(page.getByRole('radio', { name: 'System' })).toBeEnabled()
}

test('applies the system and saved themes before hydration without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.emulateMedia({ colorScheme: 'dark' })
  await openBeforeHydration(page, 'dark')
  const system = page.getByRole('radio', { name: 'System' })
  await expect(system).toBeChecked()
  await page.keyboard.press('Tab')
  await expect(system).toBeFocused()
  await page.keyboard.press('ArrowRight')
  const light = page.getByRole('radio', { name: 'Light' })
  await expect(light).toBeChecked()
  await expect(page.locator('html')).toHaveClass('light')

  await openBeforeHydration(page, 'light')
  await expect(light).toBeChecked()
  expect(errors).toEqual([])
})

test('follows system changes until an explicit theme is selected', { tag: '@a11y' }, async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const root = page.locator('html')
  const system = page.getByRole('radio', { name: 'System' })
  await expect(system).toBeChecked()
  await expect(root).toHaveClass('light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveClass('dark')

  await system.press('ArrowLeft')
  await expect(page.getByRole('radio', { name: 'Dark' })).toBeChecked()
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(root).toHaveClass('dark')
  await expectAccessible(page)

  const otherPage = await page.context().newPage()
  await otherPage.goto('/')
  await expect(otherPage.getByRole('radio', { name: 'Dark' })).toBeChecked()
  await page.keyboard.press('ArrowRight')
  await expect(system).toBeChecked()
  await expect(root).toHaveClass('light')
  await expect(otherPage.getByRole('radio', { name: 'System' })).toBeChecked()
})
