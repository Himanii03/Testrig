
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class PracticePage {
  couponInput: Locator;
  couponApply: Locator;
  exportButton: Locator;
  copyButton: Locator;
  orderTotal: Locator;
  exportStatus: Locator;
  copyStatus: Locator;

  constructor(private page: Page) {

    this.couponInput = this.page.getByTestId('coupon-input');
    this.couponApply = this.page.getByTestId('coupon-apply');
    this.exportButton = this.page.getByTestId('export-button');
    this.copyButton = this.page.getByTestId('copy-link');
    this.orderTotal = this.page.getByTestId('order-total');
    this.exportStatus = this.page.getByTestId('export-status');
    this.copyStatus = this.page.getByTestId('copy-status');

  }

  async open() {
    Logger.log('STEP STARTED: Opening practice page');

    try {
      const response = await this.page.goto(
        practicePages.annotationPage()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Practice page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.couponInput.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Practice page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Practice page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async applyCoupon() {
    Logger.log('STEP STARTED: Applying SAVE10 coupon');

    try {
      await this.couponInput.fill('SAVE10');

      Logger.log('STEP PASSED: Coupon entered successfully');

      await this.couponApply.click();

      Logger.log('STEP PASSED: Apply coupon button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Applying coupon failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async exportCSV() {
    Logger.log('STEP STARTED: Exporting CSV');

    try {
      await this.exportButton.click();

      Logger.log('STEP PASSED: Export CSV button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Export CSV failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async copyLink() {
    Logger.log('STEP STARTED: Copying practice page link');

    try {
      await this.copyButton.click();

      Logger.log('STEP PASSED: Copy link button clicked successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Copy link failed. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
