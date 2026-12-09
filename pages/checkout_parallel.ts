import { expect, type Page,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';

export class Checkout {
  checkoutCart:Locator ;
  checkoutPayment:Locator ;
  checkoutConfirm:Locator ;
  checkoutPay:Locator ;

  constructor(private page: Page) {
    this.checkoutCart = this.page.getByTestId('checkout-cart');
    this.checkoutPayment = this.page.getByTestId('checkout-payment');
    this.checkoutConfirm = this.page.getByTestId('checkout-confirm');
    this.checkoutPay = this.page.getByTestId('checkout-pay');
  }

  async open() {
    await this.page.goto(practicePages.parallel());
  }

  async pay() {
    await expect(this.checkoutCart).toHaveText('Ready');
    await this.checkoutPay.click();
  }
} 