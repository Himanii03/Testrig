
import type { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(
      `/testing/page-objects/shop?a=${process.env.pageobject_Token}`
    );
  }

  async addProduct(testId: string) {
    await this.page.getByTestId(testId).click();
  }

  async openCart() {
    await this.page.getByTestId('cart-link').click();
  }
}
