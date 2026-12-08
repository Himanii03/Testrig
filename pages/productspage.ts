import type { Page,Locator  } from '@playwright/test';
import { practicePages } from './practicePage';
export class ProductsPage {
  cartLink:Locator ;

  constructor(private page: Page) {
    this.cartLink = this.page.getByTestId('cart-link');
  }

  async open() {
    await this.page.goto(
      practicePages.objectPage()
    );
  }

  async addProduct(testId: string) {
    await this.page.getByTestId(testId).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
} 
