
import type { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(
      `/testing/page-objects/shop?a=${process.env.pageobject_Token}`
    );
  }

  async opencart() {
    await this.page.getByText('Cart · 2').click();
  }

  async order() {
    await this.page.getByRole('button', { name: /place order/i }).click();
  }

  get confirmation() {
    return this.page.getByTestId('order-confirmation');
  }
}
