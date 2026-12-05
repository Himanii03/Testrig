// assignment 11

import { test as teardown } from '@playwright/test';
import { practicePage } from '../pages/practice-page11';
teardown('sign out', async ({ browser }) => {
  const page = await browser.newPage({ storageState: 'playwright/.auth/user.json' });
  await page.goto(practicePage());
  await page.getByTestId('member-sign-out').click();
});