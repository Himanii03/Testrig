import type { Page } from '@playwright/test';
import { practicePages } from './practicePage';

export class Orders {
  orderIdInput;
  orderCreateButton;
  orderResult;

  constructor(private page: Page) {
    this.orderIdInput = this.page.getByTestId('order-id');
    this.orderCreateButton = this.page.getByTestId('order-create');
    this.orderResult = this.page.getByTestId('order-result');
  }

  async open() {
    await this.page.goto(practicePages.parallel());
  }

  async createOrder(id: string) {
    await this.orderIdInput.fill(id);
    await this.orderCreateButton.click();
  }
} 