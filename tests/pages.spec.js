import { test as base, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES } from '../src/pages.js';

const BLANK_IMAGE = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>';

const test = base.extend({
  problems: [async ({ page }, use) => {
    const problems = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) problems.push(message.text());
    });
    // Stubs other hosts, so an outage at GitHub's image server cannot block a deploy.
    await page.route((url) => url.hostname !== 'localhost', (route) =>
      route.fulfill({ contentType: 'image/svg+xml', body: BLANK_IMAGE }));
    await use(problems);
    expect(problems, 'browser console problems').toEqual([]);
  }, { auto: true }],
});

for (const { path, title } of PAGES) {
  test.describe(`page ${path}`, () => {
    test('loads directly and fits the screen', async ({ page }) => {
      const response = await page.goto(path);

      expect(response.status()).toBe(200);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole('main').getByRole('heading', { level: 2 }).first()).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, 'sideways scroll in px').toBeLessThanOrEqual(0);
    });

    test('has no detectable accessibility violations', async ({ page }) => {
      await page.goto(path);

      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(', ')}`)).toEqual([]);
    });
  });
}

test('navigation updates the page and its title', async ({ page }) => {
  await page.goto('/');

  for (const [name, path] of [['Timeline', '/timeline'], ['Projects', '/projects'], ['Contact', '/contact'], ['Home', '/']]) {
    await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(PAGES.find((entry) => entry.path === path).title);
  }
});

test('theme follows the system, then remembers the choice', async ({ page, colorScheme }) => {
  const html = page.locator('html');
  const other = colorScheme === 'dark' ? 'light' : 'dark';
  await page.goto('/');
  await expect(html).toHaveClass(`theme-${colorScheme}`);

  await page.getByRole('button', { name: 'Toggle dark mode' }).click();
  await expect(html).toHaveClass(`theme-${other}`);

  await page.reload();
  await expect(html).toHaveClass(`theme-${other}`);
});

const runningKeywords = (page) => page.evaluate(() => document.getAnimations()
  .filter(({ animationName }) => animationName?.startsWith('kw-')).length);

test('animations follow the system, then remember the choice', async ({ page }) => {
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Toggle animations' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.kw-play').first()).toBeAttached();
  await expect(html).toHaveAttribute('data-motion', 'off');
  expect(await runningKeywords(page)).toBe(0);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(html).toHaveAttribute('data-motion', 'on');
  await expect.poll(() => runningKeywords(page)).toBeGreaterThan(0);

  await toggle.click();
  await expect(html).toHaveAttribute('data-motion', 'off');
  expect(await runningKeywords(page)).toBe(0);

  await page.reload();
  await expect(html).toHaveAttribute('data-motion', 'off');

  await toggle.click();
  await expect(html).toHaveAttribute('data-motion', 'on');
  await expect.poll(() => runningKeywords(page)).toBeGreaterThan(0);
});

test('keyword animations stop on their own and replay on hover', async ({ page }) => {
  await page.goto('/projects');
  const keyword = page.locator('.kw').first();
  await keyword.scrollIntoViewIfNeeded();
  await expect(keyword).toHaveClass(/kw-play/);
  await expect.poll(() => runningKeywords(page), { timeout: 8_000 }).toBe(0);

  await keyword.dispatchEvent('pointerenter');
  await expect.poll(() => runningKeywords(page)).toBeGreaterThan(0);
});
