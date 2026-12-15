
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

  }

  async open() {
    Logger.log('STEP STARTED: Opening coupon page');

    try {
      const response = await this.page.goto(
        practicePages.parameterize()
      );

      if (!response || !response.ok()) {
        throw new Error(
          `Coupon page failed to load. HTTP Status: ${response?.status() ?? 'No response'
          }`
        );
      }

      await this.couponCode.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Coupon page opened successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Coupon page failed to open. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }

  async applyCoupon(code: string) {
    Logger.log(`STEP STARTED: Applying coupon code ${code}`);

    try {
      await this.couponCode.fill(code);

      Logger.log('STEP PASSED: Coupon code entered successfully');

      Logger.log('STEP STARTED: Clicking apply coupon button');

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
}
