import { test as pageTest, expect } from '@playwright/test';

import { Greet } from '../pages/greet';

export const test = pageTest.extend<{
  greet: Greet;
}>({
  greet: async ({ page }, use) => {
    await use(new Greet(page));
  },
});

export { expect };