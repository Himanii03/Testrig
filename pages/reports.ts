import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Reports {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.parallel());
  }

  async generateReport(name: string) {
    await this.page.getByTestId(`report-${name}-generate`).click();
  }

  async verifyReport(name: string) {
    await expect(
      this.page.getByTestId(`report-${name}-status`)).toHaveText('Ready');
  }
}