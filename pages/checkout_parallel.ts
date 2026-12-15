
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

    await this.page.goto(practicePages.parallel());

    Logger.log('STEP PASSED: Checkout page opened successfully');
  }

  async pay() {
    Logger.log('STEP STARTED: Verifying checkout cart');

    await expect(this.checkoutCart).toHaveText('Ready');

    Logger.log('STEP PASSED: Checkout cart verified');

    Logger.log('STEP STARTED: Clicking checkout pay button');

    await this.checkoutPay.click();

    Logger.log('STEP PASSED: Checkout pay button clicked');
  }
}
