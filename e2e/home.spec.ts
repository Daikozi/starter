import { expect, test } from '@playwright/test'

import { expectAccessible } from './accessibility'

for (const [locale, greeting, theme, action, zero, one, two] of [
  ['fr', 'Bonjour le monde !', 'Thème', 'Dire bonjour', 'Aucun bonjour', '1 bonjour', '2 bonjours'],
  ['en', 'Hello world!', 'Theme', 'Say hello', 'No greetings', '1 greeting', '2 greetings'],
]) {
  test(`opens /${locale} directly and counts greetings`, { tag: '@a11y' }, async ({ page }) => {
    const response = await page.goto(`/${locale}`)
    expect(response?.ok()).toBe(true)
    await expect(page).toHaveURL(`/${locale}`)
    await expect(page.locator('html')).toHaveAttribute('lang', locale)
    await expect(page).toHaveTitle(greeting)
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { level: 1, name: greeting })).toBeVisible()
    await expect(main.getByRole('group', { name: theme })).toBeEnabled()
    const count = main.getByRole('status')
    const button = main.getByRole('button', { name: action })
    await expect(count).toHaveText(zero)
    await button.click()
    await expect(count).toHaveText(one)
    await button.click()
    await expect(count).toHaveText(two)
    await expectAccessible(page)
  })
}

test('uses the French fallback label and keeps the selected theme when switching languages', async ({ page }) => {
  await page.goto('/en')
  await page.getByRole('radio', { name: 'Dark' }).check()
  const french = page.getByRole('link', { name: 'Français' })
  await expect(french).toHaveAttribute('lang', 'fr')
  await french.press('Enter')
  await expect(page).toHaveURL('/fr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.getByRole('heading', { name: 'Bonjour le monde !' })).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Sombre' })).toBeChecked()
  await expect(page.locator('html')).toHaveClass('dark')
  await page.goto('/')
  await expect(page).toHaveURL('/fr')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL('/en')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: 'Hello world!' })).toBeVisible()
})

for (const [locale, path] of [
  ['de-DE', '/fr'],
  ['en-GB', '/en'],
  ['fr-CA', '/fr'],
]) {
  test.describe(`browser language ${locale}`, () => {
    test.use({ locale })

    test(`redirects to ${path} on the first visit`, async ({ page }) => {
      await page.goto('/')
      await expect(page).toHaveURL(path)
    })
  })
}

test('returns a 404 for an unknown locale', async ({ request }) => {
  const response = await request.get('/de')
  expect(response.status()).toBe(404)
})
