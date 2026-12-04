//Loginpage.ts assignment 3

import type { Page } from '@playwright/test';
export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(
      `${process.env.BASE_URL}/testing/page-objects/shop?a=${process.env.ASSIGNMENT_TOKEN}`
    );
  }

  async signIn(email: string, password: string) {
    const emailInput = this.page.getByTestId('shop-email');
    const passwordInput = this.page.getByTestId('shop-password');
    const signinButton = this.page.getByTestId('shop-signin');

    await emailInput.fill(email);
    await passwordInput.fill(password);
    await signinButton.click();
  }

  async login() {
    await this.open();
    await this.signIn(
      process.env.SHOP_EMAIL!,
      process.env.SHOP_PASSWORD!
    );
  }
}





//assignment 5 
//await this.page.goto(`/testing/cross-browser/shop?a=${process.env.ASSIGNMENT_TOKEN}`);
