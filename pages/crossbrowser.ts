
import type { Page } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class CrossBrowser {
  constructor(private page: Page) { }

  async open() {
    Logger.log('STEP STARTED: Opening cross-browser page');

    await this.page.goto(practicePages.CrossBrowser());

    Logger.log('STEP PASSED: Cross-browser page opened successfully');
  }
}
