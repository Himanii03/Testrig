import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Orders {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.parallel());
  }

  async createOrder(id: string) {
    await this.page.getByTestId('order-id').fill(id);
    await this.page.getByTestId('order-create').click();
  }

  get orderResult() {
    return this.page.getByTestId('order-result');
  }
}