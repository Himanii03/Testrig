
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class ProductsPage {
  cartLink: Locator;

  constructor(private page: Page) {
    this.cartLink = this.page.getByTestId('cart-link');

    Logger.log('PRODUCTS PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening products page');

    await this.page.goto(
      practicePages.objectPage()
    );

    Logger.log('STEP PASSED: Products page opened successfully');
  }

  async addProduct(testId: string) {
    Logger.log(`STEP STARTED: Adding product with test ID ${testId}`);

    await this.page.getByTestId(testId).click();

    Logger.log(`STEP PASSED: Product with test ID ${testId} clicked`);
  }

  async openCart() {
    Logger.log('STEP STARTED: Opening shopping cart');

    await this.cartLink.click();

    Logger.log('STEP PASSED: Shopping cart opened successfully');
  }
}
