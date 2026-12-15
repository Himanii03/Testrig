
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Orders {
  orderIdInput: Locator;
  orderCreateButton: Locator;
  orderResult: Locator;

  constructor(private page: Page) {

    this.orderIdInput = this.page.getByTestId('order-id');
    this.orderCreateButton = this.page.getByTestId('order-create');
    this.orderResult = this.page.getByTestId('order-result');

  }

  async open() {
    Logger.log('STEP STARTED: Opening orders page');

    try {
      const response = await this.page.goto(
        practicePages.parallel()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Orders page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.orderIdInput.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Orders page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Orders page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async createOrder(id: string) {
    Logger.log('STEP STARTED: Creating order');

    try {
      Logger.log('STEP STARTED: Entering order ID');

      await this.orderIdInput.fill(id);

      Logger.log('STEP PASSED: Order ID entered successfully');

      Logger.log('STEP STARTED: Clicking create order button');

      await this.orderCreateButton.click();

      Logger.log('STEP PASSED: Create order button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Creating order failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
