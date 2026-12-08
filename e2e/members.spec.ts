
import { test, expect } from '../fixtures/globalsetup_fixture';

test('opens the account already signed in', async ({ globalSetup }) => {
  await globalSetup.open();

  await expect(globalSetup.memberStatus)
    .toHaveText('Signed in as tester');

  await expect(globalSetup.sessionSource)
    .toHaveText('Restored from saved state');
});