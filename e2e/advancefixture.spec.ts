
// // assignment 6

import { test, expect } from '../fixtures/index';
import { AdvanceFixture } from '../pages/advancefixture';

test('sign up with the worker account', async ({ page, account }) => {
  const advanceFixture = new AdvanceFixture(page);

  const signupEmail = advanceFixture.signupEmail;
  const signupSubmit = advanceFixture.signupSubmit;
  const signedInAs = advanceFixture.signedInAs;

  await signupEmail.fill(account.email);
  await signupSubmit.click();

  await expect(signedInAs).toHaveText(account.email);
});

test('prices use the project currency', async ({ page, currency }) => {
  const advanceFixture = new AdvanceFixture(page);

  const storeCurrency = advanceFixture.storeCurrency;

  await expect(storeCurrency).toHaveText(currency);
});
