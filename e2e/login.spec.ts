import { test, expect } from '@playwright/test';

test('signs in with the .env credentials', async ({ page }) => {
    await page.goto(`/testing/framework-setup/login?a=${process.env.ASSIGNMENT_TOKEN}`);
    await page.getByTestId('env-email').fill(process.env.DEMO_EMAIL!);
    await page.getByTestId('env-password').fill(process.env.DEMO_PASSWORD!);
    await page.getByTestId('env-submit').click();
    await expect(page.getByTestId('env-success')).toBeVisible();
  });