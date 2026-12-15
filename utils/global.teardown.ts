import { test as teardown } from '@playwright/test';
import { GlobalSetup } from '../pages/globalsetup';
import { Logger } from './logger';

teardown('sign out', async ({ browser }) => {
  Logger.log('TEST STARTED: Global sign-out teardown');
  const page = await browser.newPage({
    storageState: 'playwright/.auth/user.json',
  });

  try {
    const globalSetup = new GlobalSetup(page);

    await globalSetup.open();
    await globalSetup.signOut();
    Logger.log('TEST PASSED: Global sign-out teardown');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    Logger.log(`TEST FAILED: Global sign-out teardown | ${message}`);
    throw error;
  } finally {
    await page.close();
  }
}); 