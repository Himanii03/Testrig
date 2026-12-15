
import type { Page } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class CrossBrowser {
  constructor(private page: Page) {
  }

  async open() {
    Logger.log('STEP STARTED: Opening cross-browser page');

    try {
      const response = await this.page.goto(
        practicePages.CrossBrowser()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Cross-browser page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.page.waitForURL(/.*/, {
        timeout: 10000
      });

      Logger.log(
        'STEP PASSED: Cross-browser page opened successfully'
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Cross-browser page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
