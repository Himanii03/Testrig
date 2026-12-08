import { test as pageTest, expect } from '@playwright/test';

import { EnvLogin } from '../pages/login';

export const test = pageTest.extend<{
  envLogin: EnvLogin;
}>({
  envLogin: async ({ page }, use) => {
    await use(new EnvLogin(page));
  },
});

export { expect };
 