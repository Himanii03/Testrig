import { test as base, expect } from './baseFixture';
import { Logger } from '../utils/logger';
import { Timeout } from '../pages/timeout';

export const test = base.extend<{ signedIn: Timeout }>({
  signedIn: [async ({ page }, use) => {
    const timeout = new Timeout(page);
    try {
      await timeout.open();
      await timeout.signIn();
      await use(timeout);
    } catch (error) {
      throw error;
    }
  }, { timeout: 20_000 }],
});

export { expect };