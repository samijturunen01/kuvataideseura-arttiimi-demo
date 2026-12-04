/**
 * Customer-specific browser tests for Kuvataideseura Arttiimi ry. The generic suite in
 * tests/starter covers routing, SEO, forms, privacy, a11y, cursor and responsiveness.
 */
import { expect, test } from '@playwright/test'
import { ready, trackErrors, url } from '../starter/helpers'

test('home: H1, primary CTA and verified fees are visible on first paint', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  const h1 = page.locator('h1')
  await expect(h1).toHaveText(/Tee ja koe kuvataidetta Kuopiossa/)
  await expect(h1).toBeVisible()
  const cta = page.getByRole('link', { name: /Liity jäseneksi/ }).first()
  await expect(cta).toBeVisible()
  await expect(page.getByText('Jäsenmaksu 30 € vuodessa, opiskelijat 15 €')).toBeVisible()
  await ready(page)
  expect(errors).toEqual([])
})

test('home: the signature bloom plays on a fresh load and never hides the headline', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('html')).toHaveClass(/intro/)
  // The H1 and CTA are fully opaque while the intro runs.
  const opacity = await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)
  expect(opacity).toBe('1')
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 4000 })
})

test('home: the logo is the authentic artwork and links home', async ({ page }) => {
  await page.goto(url('/nayttelyt'))
  const logo = page.locator('header [data-home-link] img')
  await expect(logo).toHaveAttribute('src', /arttiimi-logo/)
  await expect(logo).toHaveAttribute('alt', /Kuvataideseura Arttiimi ry/)
  await ready(page)
  await page.locator('header [data-home-link]').click()
  await expect(page.locator('h1')).toHaveText(/Tee ja koe kuvataidetta Kuopiossa/)
})

test('membership: the form preselects membership and shows the student option', async ({ page }) => {
  await page.goto(url('/jasenyys'))
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await expect(form.locator('input[type="radio"][value="jasenyys"]')).toBeChecked()
  await expect(form.getByLabel('Olen opiskelija (jäsenmaksu 15 €)')).toBeVisible()
  // Choosing another topic swaps the introduction for a required message field.
  await form.locator('input[type="radio"][value="muu"]').check()
  await expect(form.getByLabel('Olen opiskelija (jäsenmaksu 15 €)')).toHaveCount(0)
  await expect(form.locator('textarea[name="message"]')).toBeVisible()
})

test('membership: a demo submission says nothing was sent', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('http://localhost')) requests.push(r.url())
  })
  await page.goto(url('/jasenyys'))
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await form.getByLabel(/^Nimi/).fill('Testi Henkilö')
  await form.getByLabel(/^Sähköposti/).fill('testi@example.com')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('studio: verified prices are listed', async ({ page }) => {
  await page.goto(url('/tilat'))
  const table = page.locator('table')
  for (const price of ['17 €', '25 €', '30 €']) await expect(table).toContainText(price)
  await expect(page.locator('input[type="radio"][value="tilat"]')).toBeChecked()
})

test('contact: map loads only on request and directions open in Google Maps', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  const directions = page.getByRole('link', { name: /Katso reittiohjeet/ })
  await expect(directions).toHaveAttribute('href', /google\.com\/maps\/dir\/.*Vuorikatu%209%20C/)
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'arttiimikuvataideseura@gmail.com' }).first()).toHaveAttribute('href', 'mailto:arttiimikuvataideseura@gmail.com')
  await expect(page.getByRole('link', { name: '040 9365022' }).first()).toHaveAttribute('href', 'tel:+358409365022')
})

test('gallery: an artwork opens in a dialog that closes with Escape', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const work = page.getByRole('button', { name: /Avaa suurempana: Irja Sokka/ })
  await work.scrollIntoViewIfNeeded()
  await work.click()
  const dialog = page.locator('dialog.artwork-dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('Säkenöivää voimaa')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(work).toBeFocused()
})

test('association: board 2026 and history are shown', async ({ page }) => {
  await page.goto(url('/yhdistys'))
  await expect(page.getByRole('heading', { name: 'Toimintaa pyörittävät vapaaehtoiset' })).toBeVisible()
  await expect(page.getByText('Irja Sokka').first()).toBeVisible()
  await expect(page.getByText(/4\.5\.1979/)).toBeVisible()
})
