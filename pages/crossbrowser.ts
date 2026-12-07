import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class CrossBrowser {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.LoginPage());
  }
}