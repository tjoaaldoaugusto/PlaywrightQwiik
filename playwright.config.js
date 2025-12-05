import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  paths: ['/Users/aldoaugusto/AutomationProject/Playwright-Qwiik/tests/features/**/*.feature'], // Path to your .feature files
  require: ['/Users/aldoaugusto/AutomationProject/Playwright-Qwiik/tests/steps/*.js'],         // Path to your step definition files
  // Optional: import the test fixture from your steps file
  // importTestFrom: 'steps/fixtures.ts',
});

export default defineConfig({
  testDir,
  // ... other Playwright configurations
});

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  retries: 1,
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: devices['Desktop Chrome'],
    }
    // {
    //   name: 'firefox',
    //   use: devices['Desktop Firefox'],
    // },
    // {
    //   name: 'webkit',
    //   use: devices['Desktop Safari'],
    // }
  ]
});