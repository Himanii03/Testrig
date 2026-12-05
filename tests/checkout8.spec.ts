
// assignment 8 
import { test, expect } from '@playwright/test';
import { practicePage } from '../pages/practice-page8';
test.describe('checkout', () => {
    test.describe.configure({ mode: 'serial' });
    test('cart is ready', async ({ page }) => {
      await page.goto(practicePage());
      await expect(page.getByTestId('checkout-cart')).toHaveText('Ready');
    });
    test('payment goes through', async ({ page }) => {   // fails: the service is down
      await page.goto(practicePage());
      await page.getByTestId('checkout-pay').click();
      await expect(page.getByTestId('checkout-payment')).toHaveText('Paid');
    });
    test('order is confirmed', async ({ page }) => {      // skipped after the failure
      await page.goto(practicePage());
      await expect(page.getByTestId('checkout-confirm')).toHaveText('Confirmed');
    });
  });