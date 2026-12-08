
import type { Page } from '@playwright/test';

export class AdvanceFixture {
  constructor(private page: Page) {}

  get signupEmail() {
    return this.page.getByTestId('signup-email');
  }

  get signupSubmit() {
    return this.page.getByTestId('signup-submit');
  }

  get signedInAs() {
    return this.page.getByTestId('signed-in-as');
  }

  get storeCurrency() {
    return this.page.getByTestId('store-currency');
  }
}
