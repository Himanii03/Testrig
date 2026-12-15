
import type { Page, Locator } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class Coupon {
  couponCode: Locator;
  couponApply: Locator;
  couponResult: Locator;

  constructor(private page: Page) {
    this.couponCode = this.page.getByTestId('coupon-code');
    this.couponApply = this.page.getByTestId('coupon-apply');
    this.couponResult = this.page.getByTestId('coupon-result');

    Logger.log('COUPON PAGE: Locators initialized');
  }

  async open() {
    Logger.log('STEP STARTED: Opening coupon page');

    await this.page.goto(practicePages.parameterize());

    Logger.log('STEP PASSED: Coupon page opened successfully');
  }

  async applyCoupon(code: string) {
    Logger.log(`STEP STARTED: Entering coupon code ${code}`);

    await this.couponCode.fill(code);

    Logger.log('STEP PASSED: Coupon code entered');

    Logger.log('STEP STARTED: Clicking apply coupon button');

    await this.couponApply.click();

    Logger.log('STEP PASSED: Apply coupon button clicked');
  }
}
