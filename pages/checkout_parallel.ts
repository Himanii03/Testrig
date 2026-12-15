
import { expect, type Page, type Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Checkout {
  checkoutCart: Locator;
  checkoutPayment: Locator;
  checkoutConfirm: Locator;
  checkoutPay: Locator;

  constructor(private page: Page) {

    this.checkoutCart = this.page.getByTestId('checkout-cart');
    this.checkoutPayment = this.page.getByTestId('checkout-payment');
    this.checkoutConfirm = this.page.getByTestId('checkout-confirm');
    this.checkoutPay = this.page.getByTestId('checkout-pay');

  }

  async open() {
    Logger.log('STEP STARTED: Opening checkout page');

    try {
      const response = await this.page.goto(
        practicePages.parallel()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Checkout page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.checkoutCart.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Checkout page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Checkout page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async pay() {
    Logger.log('STEP STARTED: Verifying checkout cart');

    try {
      await expect(this.checkoutCart).toHaveText('Ready');

      Logger.log('STEP PASSED: Checkout cart verified successfully');

      Logger.log('STEP STARTED: Clicking checkout pay button');

      await this.checkoutPay.click();

      Logger.log('STEP PASSED: Checkout pay button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Checkout payment process failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
