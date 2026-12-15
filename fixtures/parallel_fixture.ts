import { test as pageTest, expect } from './baseFixture';
import { Logger } from '../utils/logger';

import { Reports } from '../pages/reports';
import { Orders } from '../pages/orders';
import { Checkout } from '../pages/checkout_parallel';

export const test = pageTest.extend<{
  reports: Reports;
  orders: Orders;
  checkout: Checkout;
}>({
  reports: async ({ page }, use) => {
    await use(new Reports(page));
  },

  orders: async ({ page }, use) => {
    await use(new Orders(page));
  },

  checkout: async ({ page }, use) => {
    await use(new Checkout(page));
  },
});

export { expect };