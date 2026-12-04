// import 'dotenv/config';
// import { defineConfig, devices } from '@playwright/test';
// import dotenv from 'dotenv';
// // assignment 9
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });
// // export default defineConfig<TestOptions>({
// //   use: { baseURL: process.env.BASE_URL },
  


// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// //import dotenv from 'dotenv';
// //import path from 'path';
// //dotenv.config({ path: path.resolve(__dirname, '.env') });

// /**
//  * See https://playwright.dev/docs/test-configuration.
//  */
// //export default defineConfig({
//   testDir: './tests',
//   testMatch: ['**/*.spec.ts'],
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 : 0,
//   /* Opt out of parallel tests on CI. */
//   workers: process.env.CI ? 1 : undefined,
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: 'html',
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'on-first-retry',
//   },

//   //assignment 10
//   // timeout: 30_000,
//   // globalTimeout: 10 * 60_000,
//   // expect: { timeout: 5_000 },
//   // use: {
//   //   baseURL: process.env.BASE_URL,
//   //   actionTimeout: 10_000,
//   //   navigationTimeout: 30_000,
//   // },

//   // projects: [
//   //   { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
//   //   { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
//   // ],

//   /* Configure projects for major browsers */
  
//   //assignment 4, 5
//   // projects: [
//   //   {
//   //     name: 'chromium',
//   //     use: { ...devices['Desktop Chrome'] },
//   //   },

//   //   {
//   //     name: 'firefox',
//   //     use: { ...devices['Desktop Firefox'] },
//   //   },

//   //   {
//   //     name: 'webkit',
//   //     use: { ...devices['Desktop Safari'] },
//   //   },
//     // projects: [
//     //   { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
//     //   { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
//     //   { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
//     // ],


// // assignment 6

// //     workers: 2,
// // projects: [
// //   { name: 'usd', use: { currency: 'USD' } },
// //   { name: 'eu',  use: { currency: 'EUR' } },
// // ],


// // projects: [
// //   { name: 'usd', use: { currency: 'USD' } },
// //   { name: 'eu',  use: { currency: 'EUR' } },
// // ],


// //assignment 7
// // projects: [
// //   { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
// //   { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
// //   { name: 'mobile',   use: { ...devices['Pixel 7'] } },
// // ],

// // projects: [
// //   { name: 'alice', use: { person: 'Alice' } },
// //   { name: 'bob',   use: { person: 'Bob' } },
// // ],

// // assignment 9


// // assignment 11
// // projects: [
// //   { name: 'setup', testMatch: /global\.setup\.ts/, teardown: 'cleanup' },
// //   { name: 'cleanup', testMatch: /global\.teardown\.ts/ },
// //   {
// //     name: 'chromium',
// //     use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
// //     dependencies: ['setup'],
// //   },
// // ],

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//   // ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });



import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
export default defineConfig({
  testDir: './tests',
  testMatch: ['**/*.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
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
