import type { Page } from '@playwright/test';
import { practicePages } from '../utils/practicePage.utils';

export class Coupon {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(practicePages.parameterize());
  }

  async applyCoupon(code: string) {
    await this.page.getByTestId('coupon-code').fill(code);
    await this.page.getByTestId('coupon-apply').click();
  }

  get couponResult() {
    return this.page.getByTestId('coupon-result');
  }
}