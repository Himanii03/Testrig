
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class EnvLogin {
  emailInput: Locator;
  passwordInput: Locator;
  submitButton: Locator;
  success: Locator;

  constructor(private page: Page) {

    this.emailInput = this.page.getByTestId('env-email');
    this.passwordInput = this.page.getByTestId('env-password');
    this.submitButton = this.page.getByTestId('env-submit');
    this.success = this.page.getByTestId('env-success');

  }

  async open() {
    Logger.log('STEP STARTED: Opening environment login page');

    try {
      const response = await this.page.goto(
        practicePages.Login()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Environment login page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.emailInput.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log(
        'STEP PASSED: Environment login page opened successfully'
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Environment login page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async signIn() {
    Logger.log('STEP STARTED: Signing in with environment credentials');

    try {
      const email = process.env.DEMO_EMAIL;
      const password = process.env.DEMO_PASSWORD;

      if (!email || !password) {
        throw new Error(
          'DEMO_EMAIL or DEMO_PASSWORD environment variable is missing'
        );
      }

      Logger.log('STEP STARTED: Entering email');

      await this.emailInput.fill(email);

      Logger.log('STEP PASSED: Email entered successfully');

      Logger.log('STEP STARTED: Entering password');

      await this.passwordInput.fill(password);

      Logger.log('STEP PASSED: Password entered successfully');

      Logger.log('STEP STARTED: Clicking login button');

      await this.submitButton.click();

      Logger.log('STEP PASSED: Login button clicked successfully');

      await this.success.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Login successful');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Environment login failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
