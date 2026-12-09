import type { Page ,Locator } from '@playwright/test';
import { practicePages } from './practice_page';

export class CrossBrowser {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.CrossBrowser());
  }
} 