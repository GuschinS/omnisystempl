import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

for (const width of [390, 1440]) {
  test('direct section links in new tabs at ' + width, async ({ context }) => {
    for (const id of ['features', 'regatta', 'contact']) {
      const tab = await context.newPage()
      await tab.setViewportSize({ width, height: 800 })
      await tab.goto('/#' + id)
      await tab.locator('#' + id).waitFor()
      await tab.evaluate(() => document.fonts.ready.then(() => true))
      await expect.poll(() => tab.evaluate(id => {
        const top = document.getElementById(id).getBoundingClientRect().top
        const header = document.querySelector('header').getBoundingClientRect().bottom
        const remaining = document.documentElement.scrollHeight - innerHeight - scrollY
        return top >= header - 2 && top < innerHeight && (top <= header + 2 || remaining <= 2)
      }, id)).toBe(true)
      await tab.close()
    }
  })
}

test('production CSP, local fonts and footer clearance', async ({ page }) => {
  const config = await readFile('dist/.htaccess', 'utf8')
  const policy = config.match(/Content-Security-Policy "([^"]+)"/)[1]
  expect(policy).not.toContain('unsafe-inline')
  const errors = []
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.route('**/*', async route => {
    if (route.request().resourceType() !== 'document') return route.continue()
    const response = await route.fetch()
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': policy } })
  })
  for (const path of ['/', '/kontrola-paliwa/', '/forguard-wialon/', '/polityka-prywatnosci/']) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    expect(await page.evaluate(async () => {
      await document.fonts.ready
      return [...document.fonts].some(font => font.family.includes('Inter') && font.status === 'loaded')
    })).toBe(true)
    for (const width of [375, 769, 1024, 1440]) {
      await page.setViewportSize({ width, height: 720 })
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
      await expect(page.locator('button.fixed')).toBeVisible()
      await expect.poll(() => page.evaluate(() =>
        document.querySelector('footer').getBoundingClientRect().top -
        document.querySelector('button.fixed').getBoundingClientRect().bottom
      )).toBeGreaterThan(0)
    }
  }
  expect(errors).toEqual([])
})

for (const width of [390, 1440]) {
  test('navigation, anchors, FAQ and contact at ' + width, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', route => route.request().url().startsWith(baseURL + '/')
      ? route.continue() : route.abort())
    const ids = new Map()
    const links = []
    for (const path of ['/kontrola-paliwa/', '/polityka-prywatnosci/', '/forguard-wialon/', '/']) {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      await page.addStyleTag({ content: 'html {scroll-behavior:auto !important}' })
      await page.keyboard.press('Tab')
      const skip = page.getByRole('link', { name: 'Przejdź do treści głównej' })
      await expect(skip).toBeFocused()
      await expect(skip).toBeInViewport()
      await page.keyboard.press('Enter')
      await expect(page.getByRole('main')).toBeFocused()
      if (path === '/kontrola-paliwa/') {
        const result = page.locator('output')
        await expect(result).toContainText('8 l mniej')
        await expect(result).toContainText('zbiorniku: 72 l')
        const after = page.getByLabel('Stan paliwa po tankowaniu (l)')
        await after.fill('100')
        await expect(result).toContainText('Sprawdź odczyty')
        await after.fill('200')
        await expect(result).toContainText('Bilans zgodny')
        await after.fill('192')
        await page.getByRole('tab', { name: 'Zużycie paliwa' }).click()
        await expect(result).toContainText('33,8 l/100 km')
        await expect(result).toContainText(/2,37\s*zł\/km/)
        await expect(result).toContainText(/324,80\s*zł/)
        await expect(result).toContainText(/974\s?400,00\s*zł/)
        const heights = await page.getByRole('slider').evaluate(async slider => {
          const output = document.querySelector('output')
          const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
          const sizes = new Set()
          for (let i = 0; i <= 80; i++) {
            setValue.call(slider, String(i))
            slider.dispatchEvent(new Event('input', { bubbles: true }))
            await Promise.resolve()
            sizes.add(output.offsetHeight)
          }
          return [...sizes]
        })
        expect(heights).toHaveLength(1)
        await page.getByRole('slider').press('Home')
        await expect(result).toContainText('Średnio 32 l/100 km')
        await page.getByLabel('Spalanie w ruchu').fill('26')
        await expect(result).toContainText('Oszczędność względem normy')
        await page.getByRole('button', { name: 'Przywróć dane przykładowe' }).click()
        await expect(result).toContainText('4 godz. 48 min')
        await page.getByLabel('Przebieg (km)').fill('0')
        await expect(result).toContainText('większe od zera')
        await page.getByRole('button', { name: 'Maszyna' }).click()
        await expect(result).toContainText('12 l/mth')
        await expect(result).toContainText(/84,00\s*zł\/mth/)
        await expect(result).toContainText('30 l powyżej normy')
        await expect(result).toContainText(/112,00\s*zł\/mth/)
        await expect(result).toContainText(/604\s800,00\s*zł/)
        await page.getByRole('slider').press('Home')
        await expect(page.getByLabel('Czas pracy osprzętu')).toHaveValue('20')
        await expect(result).toContainText(/537\s600,00\s*zł/)
        await page.getByLabel('Liczba maszyn').fill('1')
        await expect(result).toContainText(/26\s880,00\s*zł/)
        await page.getByRole('slider').press('End')
        await expect(page.getByLabel('Czas na biegu jałowym')).toHaveValue('20')
        await page.getByLabel('Czas pracy osprzętu').fill('0')
        await expect(result).toContainText(/21,00\s*zł\/mth/)
        await page.getByLabel('Czas na biegu jałowym').fill('0')
        await expect(result).toContainText('suma musi być większa od zera')
        await page.getByRole('tab', { name: 'Autocysterny' }).click()
        await expect(result).toContainText('30 l mniej')
        await page.keyboard.press('ArrowRight')
        await expect(page.getByRole('tab', { name: 'Magazyny paliw' })).toBeFocused()
        await expect(result).toContainText(/2\s?660,00\s*zł/)
        const price = page.getByLabel('Cena paliwa (zł/l)')
        await price.fill('6.50')
        await page.getByRole('tab', { name: 'Kontrola operacyjna' }).click()
        await expect(result).toContainText(/52,00\s*zł/)
        await page.locator('a[href="#bilans"]').click()
        await expect(result).toContainText(/2\s?470,00\s*zł/)
        await expect(result).toContainText('380 l mniej')
        await page.getByLabel('Stan zmierzony na koniec (l)').fill('7500')
        await expect(result).toContainText('Bilans zgodny')
        await expect(result).toContainText(/różnicy: 0,00\s*zł/)
        await page.getByRole('button', { name: 'Przywróć dane przykładowe' }).click()
        await expect(price).toHaveValue('7.00')
        await expect(result).toContainText('380 l mniej')
      }
      await page.evaluate(() => Promise.all(Array.from(document.images, img => {
        img.loading = 'eager'
        return img.decode()
      })))
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await expect(page.locator('a[href^="https://"]:not([target="_blank"])')).toHaveCount(0)
      ids.set(path, await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id)))
      links.push(...await page.locator('a').evaluateAll(nodes => nodes.map(n => n.href)))
    }
    for (const href of links) {
      const url = new URL(href)
      if (url.origin !== baseURL) continue
      expect(ids.has(url.pathname), href).toBeTruthy()
      if (url.hash) expect(ids.get(url.pathname), href).toContain(url.hash.slice(1))
    }
    const toggle = page.locator('header button')
    if (width < 1024) {
      await expect(toggle).toHaveAttribute('aria-controls', 'mobile-menu')
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(page.locator('#mobile-menu')).toBeVisible()
    }
    const faq = page.locator('header a[href="#faq"]:visible')
    await faq.click()
    await expect(page).toHaveURL(/#faq$/)
    if (width < 1024) {
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(page.locator('#mobile-menu')).toBeHidden()
    }
    const detail = page.locator('#faq details').first()
    await detail.locator('summary').click()
    await expect(detail).toHaveJSProperty('open', true)
    const form = page.locator('#contact form')
    expect(await form.evaluate(f => f.checkValidity())).toBe(false)
    await form.getByLabel('Imię').fill('Test')
    await form.getByLabel('E-mail').fill('test@example.com')
    await form.getByLabel('Wiadomość').fill('Test')
    const target = 'https://formspree.io/f/xgvkjdjr'
    await page.route(target, route => route.fulfill({ status: 204 }))
    const sent = page.waitForRequest(target)
    await form.locator('button').click()
    expect((await sent).method()).toBe('POST')
    await page.locator('#platformy a[href="/forguard-wialon/"]').click()
    await expect(page).toHaveURL('/forguard-wialon/')
    expect(errors).toEqual([])
  })
}
