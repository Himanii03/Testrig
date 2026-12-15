import { test as base, expect } from './baseFixture';
import { Logger } from '../utils/logger';
import { Timeout } from '../pages/timeout';

export const test = base.extend<{ signedIn: Timeout }>({
  signedIn: [async ({ page }, use) => {
    const timeout = new Timeout(page);
    try {
      await timeout.open();
      await timeout.signIn();
      Logger.log('FIXTURE SUCCESS: Signed-in timeout fixture initialized');
      await use(timeout);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Logger.log(`FIXTURE FAILED: Signed-in timeout fixture | ${message}`);
      throw error;
    }
  }, { timeout: 20_000 }],
});

export { expect };