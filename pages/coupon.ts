import type { Page } from '@playwright/test';
import { practicePages } from './practicePage';

export class Coupon {
  couponCode;
  couponApply;
  couponResult;

  constructor(private page: Page) {
    this.couponCode = this.page.getByTestId('coupon-code');
    this.couponApply = this.page.getByTestId('coupon-apply');
    this.couponResult = this.page.getByTestId('coupon-result');
  }

  async open() {
    await this.page.goto(practicePages.parameterize());
  }

  async applyCoupon(code: string) {
    await this.couponCode.fill(code);
    await this.couponApply.click();
  }
} 