// // assignment 10 
export const practicePage = () => `/testing/timeouts/lab?a=${process.env.Timeout_TOKEN}`;

// tests/fixtures.ts — sign-in takes 3 s, so the fixture gets its own timeout
import { test as base, type Page } from '@playwright/test';
export const test = base.extend<{ signedIn: Page }>({
  signedIn: [async ({ page }, use) => {
    await page.goto(practicePage());
    await page.getByTestId('sign-in').click();
    await page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });
    await use(page);
  }, { timeout: 20_000 }],
});
