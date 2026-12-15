
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Timeout {
  signInButton: Locator;
  buildReportButton: Locator;
  exportCsvButton: Locator;
  reportStatus: Locator;
  exportStatus: Locator;

  constructor(private page: Page) {
    this.signInButton = this.page.getByTestId('sign-in');
    this.buildReportButton = this.page.getByTestId('build-report');
    this.exportCsvButton = this.page.getByTestId('export-csv');
    this.reportStatus = this.page.getByTestId('report-status');
    this.exportStatus = this.page.getByTestId('export-status');

    Logger.log('TIMEOUT PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening timeout page');

    await this.page.goto(practicePages.timeouts());

    Logger.log('STEP PASSED: Timeout page opened successfully');
  }

  async signIn() {
    Logger.log('STEP STARTED: Clicking sign-in button');

    await this.signInButton.click();

    Logger.log('STEP PASSED: Sign-in button clicked');

    Logger.log('STEP STARTED: Waiting for signed-in confirmation');

    await this.page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });

    Logger.log('STEP PASSED: Signed-in confirmation displayed');
  }

  async buildReport() {
    Logger.log('STEP STARTED: Clicking build report button');

    await this.buildReportButton.click();

    Logger.log('STEP PASSED: Build report button clicked');
  }

  async exportCsv() {
    Logger.log('STEP STARTED: Clicking export CSV button');

    await this.exportCsvButton.click();

    Logger.log('STEP PASSED: Export CSV button clicked');
  }
}
