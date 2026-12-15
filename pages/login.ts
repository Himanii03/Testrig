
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

    Logger.log('ENV LOGIN: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening environment login page');

    await this.page.goto(practicePages.Login());

    Logger.log('STEP PASSED: Environment login page opened successfully');
  }

  async signIn() {
    Logger.log('STEP STARTED: Entering email');

    await this.emailInput.fill(process.env.DEMO_EMAIL!);

    Logger.log('STEP PASSED: Email entered');

    Logger.log('STEP STARTED: Entering password');

    await this.passwordInput.fill(process.env.DEMO_PASSWORD!);

    Logger.log('STEP PASSED: Password entered');

    Logger.log('STEP STARTED: Clicking login button');

    await this.submitButton.click();

    Logger.log('STEP PASSED: Login button clicked');
  }
}
