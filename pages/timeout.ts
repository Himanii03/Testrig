import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Timeout {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.timeouts());
  }

  async signIn() {
    await this.page.getByTestId('sign-in').click();
    await this.page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });
  }

  async buildReport() {
    await this.page.getByTestId('build-report').click();
  }

  async exportCsv() {
    await this.page.getByTestId('export-csv').click();
  }

  get reportStatus() {
    return this.page.getByTestId('report-status');
  }

  get exportStatus() {
    return this.page.getByTestId('export-status');
  }
}