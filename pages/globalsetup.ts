import type { Page ,Locator } from '@playwright/test';
import { practicePages } from './practice_page';

export class GlobalSetup {
  userNameInput:Locator ;
  passwordInput:Locator ;
  signInButton:Locator ;
  memberStatus:Locator ;
  sessionSource:Locator ;
  signOutButton:Locator ;

  constructor(private page: Page) {
    this.userNameInput = this.page.getByLabel('User Name');
    this.passwordInput = this.page.getByLabel('Password');
    this.signInButton = this.page.getByTestId('member-sign-in');
    this.memberStatus = this.page.getByTestId('member-status');
    this.sessionSource = this.page.getByTestId('session-source');
    this.signOutButton = this.page.getByTestId('member-sign-out');
  }
 
  async open() {
    await this.page.goto(practicePages.globalSetup());
  }

  async signIn() {
    await this.userNameInput.fill('tester');
    await this.passwordInput.fill('playwright');
    await this.signInButton.click();
  }

  async signOut() {
    await this.signOutButton.click();
  }
} 