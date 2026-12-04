import { test, expect } from '@playwright/test';

test('signs in with the .env credentials', async ({ page }) => {
    await page.goto(`https://thedappled.com/testing/framework-setup/login?a=aSEYZ3E7RBSs`);
    await page.getByTestId('env-email').fill(process.env.DEMO_EMAIL!);
    await page.getByTestId('env-password').fill(process.env.DEMO_PASSWORD!);
    await page.getByTestId('env-submit').click();
    await expect(page.getByTestId('env-success')).toBeVisible();
  });