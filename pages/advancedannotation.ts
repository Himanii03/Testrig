import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';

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
    await this.page.goto(practicePages.advancedAnnotation());

  }
  async turnOnEmailAlerts() {
    await this.settingEmail.click();

  }

}