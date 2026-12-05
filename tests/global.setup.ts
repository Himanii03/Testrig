// assignment 11

import { test as setup, expect } from '@playwright/test';
import { practicePage } from '../pages/practice-page11';
const authFile = 'playwright/.auth/user.json';

setup('sign in', async ({ page }) => {
  await page.goto(practicePage());
  await page.getByLabel('User Name').fill('tester');
  await page.getByLabel('Password').fill('playwright');
  await page.getByTestId('member-sign-in').click();
  await expect(page.getByTestId('member-status')).toHaveText('Signed in as tester');
  await page.context().storageState({ path: authFile });
}); 