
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

    Logger.log('GLOBAL SETUP: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening global setup page');

    await this.page.goto(practicePages.globalSetup());

    Logger.log('STEP PASSED: Global setup page opened successfully');
  }

  async signIn() {
    Logger.log('STEP STARTED: Entering username');

    await this.userNameInput.fill('tester');

    Logger.log('STEP PASSED: Username entered');

    Logger.log('STEP STARTED: Entering password');

    await this.passwordInput.fill('playwright');

    Logger.log('STEP PASSED: Password entered');

    Logger.log('STEP STARTED: Clicking sign-in button');

    await this.signInButton.click();

    Logger.log('STEP PASSED: Sign-in button clicked');
  }

  async signOut() {
    Logger.log('STEP STARTED: Clicking sign-out button');

    await this.signOutButton.click();

    Logger.log('STEP PASSED: Sign-out button clicked');
  }
}
