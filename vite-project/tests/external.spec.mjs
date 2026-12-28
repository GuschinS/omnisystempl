import { test, expect } from '@playwright/test'

test('external links', async ({ page, request }) => {
  test.setTimeout(90000)
  const links = new Set()
  for (const path of ['/', '/kontrola-paliwa/', '/forguard-wialon/', '/polityka-prywatnosci/']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('h1')
    for (const href of await page.locator('a[href^="https://"]').evaluateAll(nodes => nodes.map(n => n.href))) {
      links.add(href)
    }
  }
  expect(links.size).toBeGreaterThan(0)
  await Promise.all([...links].map(async href => {
    const response = await request.get(href, { timeout: 20000 })
    expect.soft(response.ok(), href + ': ' + response.status()).toBeTruthy()
  }))
})
