
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class CartPage {
  cartButton: Locator;
  placeOrderButton: Locator;
  confirmation: Locator;

  constructor(private page: Page) {
    this.cartButton = this.page.getByText('Cart · 2');
    this.placeOrderButton = this.page.getByRole('button', { name: /place order/i });
    this.confirmation = this.page.getByTestId('order-confirmation');

    Logger.log('CART PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening cart practice page');

    await this.page.goto(
      practicePages.objectPage()
    );

    Logger.log('STEP PASSED: Cart practice page opened successfully');
  }

  async opencart() {
    Logger.log('STEP STARTED: Opening shopping cart');

    await this.cartButton.click();

    Logger.log('STEP PASSED: Shopping cart opened successfully');
  }

  async order() {
    Logger.log('STEP STARTED: Clicking place order button');

    await this.placeOrderButton.click();

    Logger.log('STEP PASSED: Place order button clicked');
  }
}
