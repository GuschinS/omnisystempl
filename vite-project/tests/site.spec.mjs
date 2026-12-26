import { test, expect } from '@playwright/test'

for (const width of [390, 1440]) {
  test('navigation, anchors, FAQ and contact at ' + width, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', route => route.request().url().startsWith(baseURL + '/')
      ? route.continue() : route.abort())
    const ids = new Map()
    const links = []
    for (const path of ['/forguard-wialon/', '/']) {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      await page.addStyleTag({ content: 'html {scroll-behavior:auto !important}' })
      await page.evaluate(() => Promise.all(Array.from(document.images, img => {
        img.loading = 'eager'
        return img.decode()
      })))
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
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
    if (width < 1024) await toggle.click()
    const faq = page.locator('header a[href="#faq"]:visible')
    await faq.click()
    await expect(page).toHaveURL(/#faq$/)
    if (width < 1024) await expect(faq).toHaveCount(0)
    const detail = page.locator('#faq details').first()
    await detail.locator('summary').click()
    await expect(detail).toHaveJSProperty('open', true)
    const form = page.locator('#contact form')
    expect(await form.evaluate(f => f.checkValidity())).toBe(false)
    await form.locator('[name=name]').fill('Test')
    await form.locator('[name=email]').fill('test@example.com')
    await form.locator('[name=message]').fill('Test')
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
