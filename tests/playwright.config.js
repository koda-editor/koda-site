const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: { baseURL: process.env.SITE_URL || 'http://127.0.0.1:4173' },
  webServer: process.env.SITE_URL ? undefined : {
    command: 'python -m http.server 4173 --bind 127.0.0.1 --directory ../site',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'chromium', use: { ...devices['Pixel 7'] } },
    { name: 'webkit', use: { ...devices['iPhone 13'] } },
  ],
});
