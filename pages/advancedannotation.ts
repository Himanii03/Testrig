
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class AdvancedAnnotation {
  chartBar: Locator;
  settingEmail: Locator;
  reportDaily: Locator;
  reportYear: Locator;

  constructor(private page: Page) {
    this.chartBar = this.page.getByTestId('chart-bar');
    this.settingEmail = this.page.getByTestId('setting-email');
    this.reportDaily = this.page.getByTestId('report-daily');
    this.reportYear = this.page.getByTestId('report-year');
  }

  async open() {
    Logger.log('STEP STARTED: Opening Advanced Annotation page');

    try {
      const response = await this.page.goto(
        practicePages.advancedAnnotation()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.chartBar.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log(
        'STEP PASSED: Advanced Annotation page opened successfully'
      );

    } catch (error) {
      Logger.log(
        `STEP FAILED: Advanced Annotation page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async turnOnEmailAlerts() {
    Logger.log('STEP STARTED: Turning on email alerts');

    try {
      await this.settingEmail.click();

      Logger.log('STEP PASSED: Email alerts button clicked');
    } catch (error) {
      Logger.log(
        `STEP FAILED: Turning on email alerts failed. ${error instanceof Error ? error.message : String(error)}`
      );
      throw error;
    }
  }
}
