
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

    await this.page.goto(practicePages.advancedAnnotation());

    Logger.log('STEP PASSED: Advanced Annotation page opened successfully');
  }

  async turnOnEmailAlerts() {
    Logger.log('STEP STARTED: Turning on email alerts');

    await this.settingEmail.click();

    Logger.log('STEP PASSED: Email alerts button clicked');
  }
}
