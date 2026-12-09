import type { Page,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';
export class CartPage {
  cartButton:Locator ;
  placeOrderButton:Locator ;
  confirmation:Locator ;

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
 