import { expect, test } from '@playwright/test'

const publicPages = [
  '/',
  '/cursos',
  '/artigos',
  '/certificados',
  '/metodo-fimathe',
  '/manual',
  '/ea',
  '/relogio',
  '/sitemap',
  '/download',
]

for (const url of publicPages) {
  test(`public page ${url} loads`, async ({ page }) => {
    const response = await page.goto(url)
    expect(response?.status(), `HTTP status for ${url}`).toBeLessThan(400)
    await expect(page.locator('h1, h2').first()).toBeVisible()
  })
}

test('footer exposes the cursos link', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('footer').first()
  await expect(footer).toBeVisible()

  const cursosLink = footer.locator('a[href="/cursos"]').first()
  await expect(cursosLink).toBeVisible()
  await expect(cursosLink).toHaveText(/Cursos/)
})

test('Cursos route shows the Fimathe history showcase without hydration errors', async ({ page }) => {
  const hydrationErrors: string[] = []
  const historyVideoNavigations: string[] = []

  await page.route('https://www.youtube-nocookie.com/embed/HM0cOcrXwaM**', async (route) => {
    historyVideoNavigations.push(route.request().url())
    await route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Video</title>' })
  })

  page.on('console', (message) => {
    if (message.type() === 'error' && /hydration|didn't match/i.test(message.text())) {
      hydrationErrors.push(message.text())
    }
  })

  await page.goto('/cursos', { waitUntil: 'commit' })

  await expect(page).toHaveURL(/\/cursos$/)
  await expect(page.getByRole('heading', { level: 1, name: 'A história da Fimathe.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'O ponto de partida' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Cursos', exact: true }).first()).toHaveAttribute('href', '/cursos')
  const playVideo = page.getByRole('button', { name: /Carregar player de vídeo: Fimathe/ })
  await expect(playVideo).toBeVisible()
  await playVideo.click()

  await expect(playVideo).toBeHidden()
  const historyVideo = page.getByTitle('Fimathe: o legado de Marcelo Ferreira')
  await expect(historyVideo).toHaveAttribute('src', /youtube-nocookie\.com/, { timeout: 15000 })
  await expect(historyVideo).toHaveAttribute('src', /origin=http%3A%2F%2F127\.0\.0\.1%3A3000/, { timeout: 15000 })
  await historyVideo.scrollIntoViewIfNeeded()
  await expect.poll(() => historyVideoNavigations).toHaveLength(1)
  await expect(page.getByRole('link', { name: 'Explorar vídeos' })).toHaveAttribute('href', '/cursos/videos')
  expect(hydrationErrors).toEqual([])
})

test('sitemap lists public routes', async ({ page }) => {
  await page.goto('/sitemap')
  await expect(page.locator('main, footer').first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'Cursos' }).first()).toBeVisible()
})
