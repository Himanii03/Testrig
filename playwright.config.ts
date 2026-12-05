
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import dotenv from 'dotenv';
import path from 'path';


dotenv.config({
  path: path.resolve(__dirname, '.env'),
});

export default defineConfig<{ currency: string; person: string }>({
  testDir: './tests',
  testMatch: ['**/*.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  maxFailures: 3,
  timeout: 30_000,
  globalTimeout: 10 * 60_000,

  expect: {
    timeout: 5_000,
  },

  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || 'https://thedappled.com',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /global\.setup\.ts/,
      teardown: 'cleanup',
    },
    {
      name: 'cleanup',
      testMatch: /global\.teardown\.ts/,
    },
    {
      name: 'chromium-authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
    {
      name: 'mobile',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'usd',
      use: {
        currency: 'USD',
      },
    },
    {
      name: 'eu',
      use: {
        currency: 'EUR',
      },
    },
    {
      name: 'alice',
      use: {
        person: 'Alice',
      },
    },
    {
      name: 'bob',
      use: {
        person: 'Bob',
      },
    },
  ],
});
