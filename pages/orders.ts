import type { Page ,Locator } from '@playwright/test';
import { practicePages } from './practice_page';

export class Orders {
  orderIdInput:Locator ;
  orderCreateButton:Locator ;
  orderResult:Locator ;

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