
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class CartPage {
  cartButton: Locator;
  placeOrderButton: Locator;
  confirmation: Locator;

  constructor(private page: Page) {

    this.cartButton = this.page.getByText('Cart · 2');
    this.placeOrderButton = this.page.getByRole('button', {
      name: /place order/i
    });
    this.confirmation = this.page.getByTestId('order-confirmation');

  }

  async open() {
    Logger.log('STEP STARTED: Opening cart practice page');

    try {
      const response = await this.page.goto(
        practicePages.objectPage()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Cart practice page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.cartButton.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log(
        'STEP PASSED: Cart practice page opened successfully'
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Cart practice page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async opencart() {
    Logger.log('STEP STARTED: Opening shopping cart');

    try {
      await this.cartButton.click();

      Logger.log('STEP PASSED: Shopping cart opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Opening shopping cart failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async order() {
    Logger.log('STEP STARTED: Clicking place order button');

    try {
      await this.placeOrderButton.click();

      Logger.log('STEP PASSED: Place order button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Place order action failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
