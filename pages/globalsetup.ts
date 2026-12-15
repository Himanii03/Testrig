
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class GlobalSetup {
  userNameInput: Locator;
  passwordInput: Locator;
  signInButton: Locator;
  memberStatus: Locator;
  sessionSource: Locator;
  signOutButton: Locator;

  constructor(private page: Page) {

    this.userNameInput = this.page.getByLabel('User Name');
    this.passwordInput = this.page.getByLabel('Password');
    this.signInButton = this.page.getByTestId('member-sign-in');
    this.memberStatus = this.page.getByTestId('member-status');
    this.sessionSource = this.page.getByTestId('session-source');
    this.signOutButton = this.page.getByTestId('member-sign-out');

  }

  async open() {
    Logger.log('STEP STARTED: Opening global setup page');

    try {
      const response = await this.page.goto(
        practicePages.globalSetup()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Global setup page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.userNameInput.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Global setup page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Global setup page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async signIn() {
    Logger.log('STEP STARTED: Signing in');

    try {
      Logger.log('STEP STARTED: Entering username');

      await this.userNameInput.fill('tester');

      Logger.log('STEP PASSED: Username entered successfully');

      Logger.log('STEP STARTED: Entering password');

      await this.passwordInput.fill('playwright');

      Logger.log('STEP PASSED: Password entered successfully');

      Logger.log('STEP STARTED: Clicking sign-in button');

      await this.signInButton.click();

      Logger.log('STEP PASSED: Sign-in button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Sign-in failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async signOut() {
    Logger.log('STEP STARTED: Signing out');

    try {
      await this.signOutButton.click();

      Logger.log('STEP PASSED: Sign-out button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Sign-out failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
