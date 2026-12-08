
import type { Page } from '@playwright/test';
import { practicePages } from './practicePage';
export class CartPage {
  cartButton;
  placeOrderButton;
  confirmation;

  constructor(private page: Page) {
    this.cartButton = this.page.getByText('Cart · 2');
    this.placeOrderButton = this.page.getByRole('button', { name: /place order/i });
    this.confirmation = this.page.getByTestId('order-confirmation');
  }

  async open() {
    await this.page.goto(
      practicePages.objectPage()
    );
  }

  async opencart() {
    await this.cartButton.click();
  }

  async order() {
    await this.placeOrderButton.click();
  }
}
 