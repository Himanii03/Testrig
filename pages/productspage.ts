
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class ProductsPage {
  cartLink: Locator;

  constructor(private page: Page) {

    this.cartLink = this.page.getByTestId('cart-link');

  }

  async open() {
    Logger.log('STEP STARTED: Opening products page');

    try {
      const response = await this.page.goto(
        practicePages.objectPage()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Products page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.cartLink.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Products page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Products page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async addProduct(testId: string) {
    Logger.log(`STEP STARTED: Adding product with test ID ${testId}`);

    try {
      await this.page.getByTestId(testId).click();

      Logger.log(
        `STEP PASSED: Product with test ID ${testId} clicked successfully`
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Adding product with test ID ${testId} failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async openCart() {
    Logger.log('STEP STARTED: Opening shopping cart');

    try {
      await this.cartLink.click();

      Logger.log('STEP PASSED: Shopping cart opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Opening shopping cart failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
