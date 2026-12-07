import { test, expect } from '../fixtures/assignment1_fixture';

test('signs in with the .env credentials', async ({ envLogin }) => {
  await envLogin.open();
  await envLogin.signIn();
  await expect(envLogin.success).toBeVisible();
});