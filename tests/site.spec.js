import { gzipSync } from 'node:zlib';
import { test, expect } from '@playwright/test';
import { PAGES } from '../src/pages.js';

const MAX_PAGE_KB = 100;

test.use({ javaScriptEnabled: false });

test('content is readable without JavaScript', async ({ page }) => {
  for (const { path } of PAGES) {
    await page.goto(path);
    await expect(page.getByRole('main').getByRole('heading', { level: 2 }).first()).toBeVisible();
  }
});

test('no broken links', async ({ page, request }) => {
  test.setTimeout(60_000);
  const links = new Set();
  for (const { path } of PAGES) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="http"], a[href^="/"]').evaluateAll((all) => all.map((a) => a.href))) {
      links.add(href);
    }
  }
  expect(links.size).toBeGreaterThan(0);

  const broken = [];
  await Promise.all([...links].map(async (link) => {
    const internal = new URL(link).hostname === 'localhost';
    const status = await request.get(link, { timeout: 15_000 }).then((response) => response.status(), (error) => error.message);
    // Only 404 and 410 prove an outside link is dead: LinkedIn answers bots with 999, and outages pass.
    if (internal ? status !== 200 : [404, 410].includes(status)) {
      broken.push(`${link} (${status})`);
    } else if (status !== 200) {
      test.info().annotations.push({ type: 'unverified link', description: `${link} (${status})` });
    }
  }));
  expect(broken).toEqual([]);
});

for (const { path } of PAGES) {
  test(`page ${path} stays under ${MAX_PAGE_KB} kB compressed`, async ({ page, request }) => {
    await page.goto(path);
    const assets = await page.locator('script[src], link[rel="stylesheet"]').evaluateAll((all) => all.map((el) => el.src || el.href));
    expect(assets.length).toBeGreaterThan(0);

    const bodies = await Promise.all([path, ...assets].map(async (url) => (await request.get(url)).body()));
    const kb = bodies.reduce((total, body) => total + gzipSync(body).length, 0) / 1000;

    test.info().annotations.push({ type: 'page size', description: `${kb.toFixed(1)} kB` });
    expect(kb).toBeLessThan(MAX_PAGE_KB);
  });
}
