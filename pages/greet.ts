
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Greet {
  greeting: Locator;

  constructor(private page: Page) {
    this.greeting = this.page.getByTestId('greeting');

    Logger.log('GREET PAGE: Greeting locator initialized');
  }

  async open(name: string) {
    Logger.log(`STEP STARTED: Opening greeting page for ${name}`);

    await this.page.goto(practicePages.parameterize(`&name=${name}`));

    Logger.log(`STEP PASSED: Greeting page opened for ${name}`);
  }
}
