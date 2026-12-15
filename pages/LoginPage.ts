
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

  }

  async open() {
    Logger.log('STEP STARTED: Opening login page');

    try {
      const response = await this.page.goto(
        practicePages.objectPage()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Login page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.emailInput.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Login page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Login page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async signIn(email: string, password: string) {
    Logger.log('STEP STARTED: Signing in');

    try {
      Logger.log('STEP STARTED: Entering email');

      await this.emailInput.fill(email);

      Logger.log('STEP PASSED: Email entered successfully');

      Logger.log('STEP STARTED: Entering password');

      await this.passwordInput.fill(password);

      Logger.log('STEP PASSED: Password entered successfully');

      Logger.log('STEP STARTED: Clicking sign-in button');

      await this.signinButton.click();

      Logger.log('STEP PASSED: Sign-in button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Sign-in failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async login() {
    Logger.log('STEP STARTED: Performing login');

    const email = process.env.SHOP_EMAIL;
    const password = process.env.SHOP_PASSWORD;

    if (!email || !password) {
      const error = new Error(
        'SHOP_EMAIL or SHOP_PASSWORD environment variable is missing'
      );
      Logger.log(
        `STEP FAILED: Login process failed. ${error instanceof Error ? error.message : String(error)}`
      );
      throw error;
    }

    await this.open();
    await this.signIn(email, password);

    Logger.log('STEP PASSED: Login actions completed successfully');
  }
}
