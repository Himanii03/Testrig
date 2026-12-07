import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class AdvancedAnnotation {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.advancedAnnotation());
  }

  get chartBar() {
    return this.page.getByTestId('chart-bar');
  }

  async turnOnEmailAlerts() {
    await this.page.getByTestId('setting-email').click();
  }

  get settingEmail() {
    return this.page.getByTestId('setting-email');
  }

  get reportDaily() {
    return this.page.getByTestId('report-daily');
  }

  get reportYear() {
    return this.page.getByTestId('report-year');
  }
}