import { test, expect } from '../fixtures/globalsetup_fixture';

 const authFile = 'playwright/.auth/user.json';

test('sign in', async ({ globalSetup, page }) => {
  await globalSetup.open();
  await globalSetup.signIn();

  await expect(globalSetup.memberStatus).toHaveText('Signed in as tester');

  await page.context().storageState({ path: authFile });
});