import { test as teardown } from '@playwright/test';
import { GlobalSetup } from '../pages/global.setup';

teardown('sign out', async ({ browser }) => {
  const page = await browser.newPage({
    storageState: 'playwright/.auth/user.json',
  });

  const globalSetup = new GlobalSetup(page);

  await globalSetup.open();
  await globalSetup.signOut();

  await page.close();
}); 