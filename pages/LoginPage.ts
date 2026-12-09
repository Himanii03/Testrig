import type { Page,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';
export class LoginPage {
  emailInput :Locator ;
  passwordInput:Locator ;
  signinButton:Locator ;

  constructor(private page: Page) {
    this.emailInput = this.page.getByTestId('shop-email');
    this.passwordInput = this.page.getByTestId('shop-password');
    this.signinButton = this.page.getByTestId('shop-signin');
  }

  async open() {
    await this.page.goto(practicePages.objectPage());
  }

  async signIn(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signinButton.click();
  }

  async login() {
    await this.open();
    await this.signIn(
      process.env.SHOP_EMAIL!,
      process.env.SHOP_PASSWORD!
    );
  }
}
 