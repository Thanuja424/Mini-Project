import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  outputDir:'test-results',
  fullyParallel: false,
  retries:2,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["html"],
    ["line"],
    ["allure-playwright", {
      resultsDir: "allure-results",
    }],
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'on',
    video:'on',
    launchOptions :{
      slowMo: 2000
    }
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
