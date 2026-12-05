// assignment 11

import { test, expect } from '@playwright/test';
import { practicePage } from '../pages/practice-page11';
test('opens the account already signed in', async ({ page }) => {
  await page.goto(practicePage());
  await expect(page.getByTestId('session-source')).toHaveText('Restored from saved state');
});