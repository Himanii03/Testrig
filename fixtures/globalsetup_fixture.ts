import { test as pageTest, expect } from '@playwright/test';
import { GlobalSetup } from '../pages/globalsetup';

export const test = pageTest.extend<{
  globalSetup: GlobalSetup;
}>({
  globalSetup: async ({ page }, use) => {
    await use(new GlobalSetup(page));
  },
});

export { expect };  