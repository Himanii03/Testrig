import type { Page } from '@playwright/test';
import { practicePages } from './practicePage';

export class AdvancedAnnotation {
  chartBar;
  settingEmail;
  reportDaily;
  reportYear;

  constructor(private page: Page) {
    this.chartBar = this.page.getByTestId('chart-bar');
    this.settingEmail = this.page.getByTestId('setting-email');
    this.reportDaily = this.page.getByTestId('report-daily');
    this.reportYear = this.page.getByTestId('report-year');
  }

  async open() {
    await this.page.goto(practicePages.advancedAnnotation());
  }

  async turnOnEmailAlerts() {
    await this.settingEmail.click();
  }
} 