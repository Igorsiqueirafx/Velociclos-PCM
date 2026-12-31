import { expect, test } from '@playwright/test'

test('the implemented sitemap route loads directly', async ({ page }) => {
  await page.goto('/sitemap')
  await expect(page.getByRole('heading', { name: 'Mapa do Site', level: 1 })).toBeVisible()
})

test('desktop navigation exposes the implemented sitemap route', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')

  const maisButton = page
    .getByRole('navigation', { name: 'Menu de navegação principal' })
    .getByText('Mais', { exact: true })
  await expect(maisButton).toBeVisible()
  await maisButton.click()

  const sitemapLink = page
    .getByRole('navigation', { name: 'Menu de navegação principal' })
    .getByRole('link', { name: 'Sitemap', exact: true })
  await expect(sitemapLink).toBeVisible()
  await expect(sitemapLink).toHaveAttribute('href', '/sitemap')

  await page.goto('/sitemap')
  await expect(page.getByRole('heading', { name: 'Mapa do Site', level: 1 })).toBeVisible()
})

test('mobile navigation exposes the implemented sitemap route', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')

  const menuButton = page.getByRole('button', { name: 'Abrir menu de navegação' })
  await expect(menuButton).toBeVisible()
  await menuButton.click({ force: true })

  const mobileMenu = page.getByRole('navigation', { name: 'Menu mobile' })
  await expect(mobileMenu).toBeVisible()

  const sitemapLink = page
    .getByRole('navigation', { name: 'Menu mobile' })
    .getByRole('link', { name: 'Sitemap' })
  await expect(sitemapLink).toBeVisible()
  await expect(sitemapLink).toHaveAttribute('href', '/sitemap')

  await page.goto('/sitemap')
  await expect(page.getByRole('heading', { name: 'Mapa do Site', level: 1 })).toBeVisible()
})
