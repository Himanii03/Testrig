import { test as base, type Page } from '@playwright/test';
import { practicePage } from '../pages/practice-page10';

export const test = base.extend<{ signedIn: Page }>({
  signedIn: [async ({ page }, use) => {
    await page.goto(practicePage());
    await page.getByTestId('sign-in').click();
    await page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });
    await use(page);
  }, { timeout: 20_000 }],
});
