import { test as base } from '@playwright/test';
import { Timeout } from '../pages/timeout';

export const test = base.extend<{ signedIn: Timeout }>({
  signedIn: [async ({ page }, use) => {
    const timeout = new Timeout(page);
    await timeout.open();
    await timeout.signIn();
    await use(timeout);
  }, { timeout: 20_000 }],
});

export { expect } from '@playwright/test';