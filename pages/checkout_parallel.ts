import { expect, type Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Checkout {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.parallel());
  }

  get checkoutCart() {
    return this.page.getByTestId('checkout-cart');
  }

  async pay() {
    await expect(this.checkoutCart).toHaveText('Ready');
    await this.page.getByTestId('checkout-pay').click();
  }

  get checkoutPayment() {
    return this.page.getByTestId('checkout-payment');
  }

  get checkoutConfirm() {
    return this.page.getByTestId('checkout-confirm');
  }
}