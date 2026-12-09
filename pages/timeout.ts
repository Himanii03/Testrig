import type { Page ,Locator  } from '@playwright/test';
import { practicePages } from './practice_page';

export class Timeout {
  signInButton:Locator ;
  buildReportButton:Locator ;
  exportCsvButton:Locator ;
  reportStatus:Locator ;
  exportStatus:Locator ;

  constructor(private page: Page) {
    this.signInButton = this.page.getByTestId('sign-in');
    this.buildReportButton = this.page.getByTestId('build-report');
    this.exportCsvButton = this.page.getByTestId('export-csv');
    this.reportStatus = this.page.getByTestId('report-status');
    this.exportStatus = this.page.getByTestId('export-status');
  }

  async open() {
    await this.page.goto(practicePages.timeouts());
  }

  async signIn() {
    await this.signInButton.click();
    await this.page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });
  }

  async buildReport() {
    await this.buildReportButton.click();
  }

  async exportCsv() {
    await this.exportCsvButton.click();
  }
} 