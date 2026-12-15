
import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Reports {
  constructor(private page: Page) {
  }

  async open() {
    Logger.log('STEP STARTED: Opening reports page');

    try {
      const response = await this.page.goto(
        practicePages.parallel()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Reports page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.page.getByTestId('report-daily-generate').waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Reports page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Reports page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async generateReport(name: string) {
    Logger.log(`STEP STARTED: Generating ${name} report`);

    try {
      await this.page.getByTestId(`report-${name}-generate`).click();

      Logger.log(
        `STEP PASSED: ${name} report generation button clicked successfully`
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Generating ${name} report failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async verifyReport(name: string) {
    Logger.log(`STEP STARTED: Verifying ${name} report status`);

    try {
      await expect(
        this.page.getByTestId(`report-${name}-status`)
      ).toHaveText('Ready');

      Logger.log(
        `STEP PASSED: ${name} report verified successfully`
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Verifying ${name} report failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
