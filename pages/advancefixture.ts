
import type { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/logger';

export class AdvanceFixture {
  signupEmail: Locator;
  signupSubmit: Locator;
  signedInAs: Locator;
  storeCurrency: Locator;

  constructor(private page: Page) {

    this.signupEmail = this.page.getByTestId('signup-email');
    this.signupSubmit = this.page.getByTestId('signup-submit');
    this.signedInAs = this.page.getByTestId('signed-in-as');
    this.storeCurrency = this.page.getByTestId('store-currency');

  }

  async verifyPageLoaded() {
    Logger.log('STEP STARTED: Verifying Advance Fixture page');

    try {
      await this.signupEmail.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Advance Fixture page loaded successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Advance Fixture page failed to load. ${error instanceof Error ? error.message : String(error)}`
      );
      throw error;
    }
  }
}
