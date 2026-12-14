import { defineConfig, devices } from '@playwright/test';
import { env } from './config/environment';

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: env.isCI,
  // One local retry absorbs network blips on the public demo site; retried-and-passed tests are reported as flaky.
  retries: env.isCI ? 2 : 1,
  // Few workers: the public demo site is slow on some connections and 3 browsers x many workers overloads it.
  workers: env.isCI ? 2 : 2,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    // SauceDemo uses the "data-test" attribute instead of "data-testid".
    testIdAttribute: 'data-test',
    actionTimeout: 10_000,
    navigationTimeout: 60_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
