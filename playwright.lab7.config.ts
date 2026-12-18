import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/lab7',
  timeout: 45000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  retries: 0,
  outputDir: 'test-results-lab7',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report-lab7', open: 'never' }]],
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'lab7-chromium', use: devices['Desktop Chrome'] }],
});
