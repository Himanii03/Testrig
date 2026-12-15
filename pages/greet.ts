
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Greet {
  greeting: Locator;

  constructor(private page: Page) {

    this.greeting = this.page.getByTestId('greeting');

  }

  async open(name: string) {
    Logger.log(`STEP STARTED: Opening greeting page for ${name}`);

    try {
      const response = await this.page.goto(
        practicePages.parameterize(`&name=${encodeURIComponent(name)}`)
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Greeting page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.greeting.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log(
        `STEP PASSED: Greeting page opened successfully for ${name}`
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Greeting page failed to open for ${name}. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
