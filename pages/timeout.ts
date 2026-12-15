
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

  }

  async open() {
    Logger.log('STEP STARTED: Opening timeout page');

    try {
      const response = await this.page.goto(
        practicePages.timeouts()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Timeout page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.signInButton.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Timeout page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Timeout page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async signIn() {
    Logger.log('STEP STARTED: Signing in');

    try {
      Logger.log('STEP STARTED: Clicking sign-in button');

      await this.signInButton.click();

      Logger.log('STEP PASSED: Sign-in button clicked successfully');

      Logger.log('STEP STARTED: Waiting for signed-in confirmation');

      await this.page.getByText('Signed in as tester').waitFor({
        state: 'visible',
        timeout: 5000
      });

      Logger.log('STEP PASSED: Signed-in confirmation displayed');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Sign-in failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async buildReport() {
    Logger.log('STEP STARTED: Building report');

    try {
      await this.buildReportButton.click();

      Logger.log('STEP PASSED: Build report button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Building report failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async exportCsv() {
    Logger.log('STEP STARTED: Exporting CSV');

    try {
      await this.exportCsvButton.click();

      Logger.log('STEP PASSED: Export CSV button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Export CSV failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
