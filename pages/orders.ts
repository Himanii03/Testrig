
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

    await this.page.goto(practicePages.parallel());

    Logger.log('STEP PASSED: Orders page opened successfully');
  }

  async createOrder(id: string) {
    Logger.log('STEP STARTED: Entering order ID');

    await this.orderIdInput.fill(id);

    Logger.log('STEP PASSED: Order ID entered');

    Logger.log('STEP STARTED: Clicking create order button');

    await this.orderCreateButton.click();

    Logger.log('STEP PASSED: Create order button clicked');
  }
}
