import { test as pageTest, expect } from '@playwright/test';

import { Coupon } from '../pages/coupon';

export const test = pageTest.extend<{
  coupon: Coupon;
}>({
  coupon: async ({ page }, use) => {
    await use(new Coupon(page));
  },
});

export { expect };