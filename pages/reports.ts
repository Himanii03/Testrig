
import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Reports {
  constructor(private page: Page) { }

  async open() {
    Logger.log('STEP STARTED: Opening reports page');

    await this.page.goto(practicePages.parallel());

    Logger.log('STEP PASSED: Reports page opened successfully');
  }

  async generateReport(name: string) {
    Logger.log(`STEP STARTED: Generating ${name} report`);

    await this.page.getByTestId(`report-${name}-generate`).click();

    Logger.log(`STEP PASSED: ${name} report generation button clicked`);
  }

  async verifyReport(name: string) {
    Logger.log(`STEP STARTED: Verifying ${name} report status`);

    await expect(
      this.page.getByTestId(`report-${name}-status`)
    ).toHaveText('Ready');

    Logger.log(`STEP PASSED: ${name} report verified successfully`);
  }
}
