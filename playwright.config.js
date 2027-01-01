import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const desktop = devices['Desktop Chrome'];
const mobile = devices['Pixel 7'];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // No retries: a check that only passes on a second try should fail here.
  retries: 0,
  reporter: process.env.CI ? [['list'], ['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  // Serves the built files, so the checks run against exactly what gets deployed.
  webServer: {
    command: `npx serve dist --listen ${PORT} --no-clipboard`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop-light', testMatch: 'pages.spec.js', use: { ...desktop, colorScheme: 'light' } },
    { name: 'desktop-dark', testMatch: 'pages.spec.js', use: { ...desktop, colorScheme: 'dark' } },
    { name: 'mobile-light', testMatch: 'pages.spec.js', use: { ...mobile, colorScheme: 'light' } },
    { name: 'mobile-dark', testMatch: 'pages.spec.js', use: { ...mobile, colorScheme: 'dark' } },
    { name: 'site', testMatch: 'site.spec.js', use: desktop },
  ],
});
