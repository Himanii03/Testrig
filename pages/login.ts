import type { Page,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';
export class EnvLogin {
  emailInput:Locator ;
  passwordInput:Locator ;
  submitButton:Locator ;
  success:Locator ;

  constructor(private page: Page) {
    this.emailInput = this.page.getByTestId('env-email');
    this.passwordInput = this.page.getByTestId('env-password');
    this.submitButton = this.page.getByTestId('env-submit');
    this.success = this.page.getByTestId('env-success');
  }

  async open() {
    await this.page.goto(practicePages.Login());
  }

  async signIn() {
    await this.emailInput.fill(process.env.DEMO_EMAIL!);
    await this.passwordInput.fill(process.env.DEMO_PASSWORD!);
    await this.submitButton.click();
  }
} 