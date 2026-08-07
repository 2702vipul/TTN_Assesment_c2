import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './PrismStructure/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html',  { open: 'never', outputFolder: 'PrismStructure/execution-reports/playwright-report' }],
    ['list'],
    ['allure-playwright'],
  ],
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'api',
      testMatch: /api\/.*\.spec\.js/,
      use: {
        baseURL: 'https://api.practicesoftwaretesting.com',
      },
    },
    {
      name: 'chromium',
      testMatch: /ui\/.*\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://practicesoftwaretesting.com',
      },
    },
  ],
});
