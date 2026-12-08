// import { test, expect } from '../fixtures/globalsetup_fixture';

//  const authFile = 'playwright/.auth/user.json';

// test('sign in', async ({ globalSetup, page }) => {
//   await globalSetup.open();
//   await globalSetup.signIn();

//   await expect(globalSetup.memberStatus).toHaveText('Signed in as tester');

//   await page.context().storageState({ path: authFile });
// }); 

import fs from 'node:fs';
import { test, expect } from '../fixtures/globalsetup_fixture';

const authFile = 'playwright/.auth/user.json';

test('sign in', async ({ globalSetup, page }) => {
  await globalSetup.open();

  await globalSetup.signIn();

  // Verify successful login
  await expect(globalSetup.memberStatus)
    .toHaveText('Signed in as tester');

  // Create authentication directory
  await fs.promises.mkdir('playwright/.auth', {
    recursive: true,
  });

  // Save authentication state
  await page.context().storageState({
    path: authFile,
  });
});