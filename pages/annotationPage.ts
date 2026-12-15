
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

    Logger.log('PRACTICE PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening practice page');

    await this.page.goto(practicePages.annotationPage());

    Logger.log('STEP PASSED: Practice page opened successfully');
  }

  async applyCoupon() {
    Logger.log('STEP STARTED: Entering SAVE10 coupon');

    await this.couponInput.fill('SAVE10');

    Logger.log('STEP PASSED: Coupon entered');

    Logger.log('STEP STARTED: Clicking apply coupon button');

    await this.couponApply.click();

    Logger.log('STEP PASSED: Apply coupon button clicked');
  }

  async exportCSV() {
    Logger.log('STEP STARTED: Clicking export CSV button');

    await this.exportButton.click();

    Logger.log('STEP PASSED: Export CSV button clicked');
  }

  async copyLink() {
    Logger.log('STEP STARTED: Clicking copy link button');

    await this.copyButton.click();

    Logger.log('STEP PASSED: Copy link button clicked');
  }
}
