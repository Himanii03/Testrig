import type { Page } from '@playwright/test';

export class PracticePage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(`/testing/annotations/lab?a=${process.env.Annotation_Token}`);
  }

  async applyCoupon() {
    await this.page.getByTestId('coupon-input').fill('SAVE10');
    await this.page.getByTestId('coupon-apply').click();
  }

  async exportCSV() {
    await this.page.getByTestId('export-button').click();
  }

  async copyLink() {
    await this.page.getByTestId('copy-link').click();
  }

  get orderTotal() {
    return this.page.getByTestId('order-total');
  }

  get exportStatus() {
    return this.page.getByTestId('export-status');
  }

  get copyStatus() {
    return this.page.getByTestId('copy-status');
  }
}