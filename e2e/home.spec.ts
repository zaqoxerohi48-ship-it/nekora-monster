import { expect, test } from '@playwright/test'

test('the homepage loads and fits the viewport', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.ok()).toBe(true)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('the theme defaults to dark and persists across reloads', async ({ page }) => {
  await page.goto('/')
  const root = page.locator('html')
  const menu = page.getByRole('button', { name: 'Открыть меню' })
  const toggle = page.getByRole('button', { name: 'Переключить тему' })

  await expect(root).toHaveClass(/\bdark\b/)
  if (await menu.isVisible()) await menu.click()
  await toggle.click()
  await expect(root).toHaveClass(/\blight\b/)
  await page.reload()
  await expect(root).toHaveClass(/\blight\b/)
  if (await menu.isVisible()) await menu.click()
  await toggle.press('Enter')
  await expect(root).toHaveClass(/\bdark\b/)
})
