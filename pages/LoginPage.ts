
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class LoginPage {
  emailInput: Locator;
  passwordInput: Locator;
  signinButton: Locator;

  constructor(private page: Page) {
    this.emailInput = this.page.getByTestId('shop-email');
    this.passwordInput = this.page.getByTestId('shop-password');
    this.signinButton = this.page.getByTestId('shop-signin');

    Logger.log('LOGIN PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening login page');

    await this.page.goto(practicePages.objectPage());

    Logger.log('STEP PASSED: Login page opened successfully');
  }

  async signIn(email: string, password: string) {
    Logger.log('STEP STARTED: Entering email');

    await this.emailInput.fill(email);

    Logger.log('STEP PASSED: Email entered');

    Logger.log('STEP STARTED: Entering password');

    await this.passwordInput.fill(password);

    Logger.log('STEP PASSED: Password entered');

    Logger.log('STEP STARTED: Clicking sign-in button');

    await this.signinButton.click();

    Logger.log('STEP PASSED: Sign-in button clicked');
  }

  async login() {
    Logger.log('STEP STARTED: Performing login');

    await this.open();

    await this.signIn(
      process.env.SHOP_EMAIL!,
      process.env.SHOP_PASSWORD!
    );

    Logger.log('STEP PASSED: Login actions completed');
  }
}
