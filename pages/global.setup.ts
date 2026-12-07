import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class GlobalSetup {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.globalSetup());
  }

  async signIn() {
    await this.page.getByLabel('User Name').fill('tester');
    await this.page.getByLabel('Password').fill('playwright');
    await this.page.getByTestId('member-sign-in').click();
  }

  get memberStatus() {
    return this.page.getByTestId('member-status');
  }

  get sessionSource() {
    return this.page.getByTestId('session-source');
  }

  async signOut() {
    await this.page.getByTestId('member-sign-out').click();
  }
}