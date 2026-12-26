import { test, expect } from '@playwright/test'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { readFile } from 'node:fs/promises'

for (const path of ['/', '/forguard-wialon/']) {
  test('Lighthouse ' + path, async ({ baseURL }, info) => {
    test.setTimeout(120000)
    const report = info.outputPath('lighthouse.json')
    await promisify(execFile)('lighthouse', [baseURL + path, '--quiet', '--output=json',
      '--output-path=' + report, '--chrome-flags=--headless',
      '--only-categories=performance,accessibility,seo'])
    const { categories } = JSON.parse(await readFile(report, 'utf8'))
    for (const [key, min] of Object.entries({ performance: 75, accessibility: 85, seo: 90 })) {
      const score = Math.round(categories[key].score * 100)
      console.log(path, key, score)
      expect.soft(score, key).toBeGreaterThanOrEqual(min)
    }
  })
}
