
import type { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/logger';

export class AdvanceFixture {
  signupEmail: Locator;
  signupSubmit: Locator;
  signedInAs: Locator;
  storeCurrency: Locator;

  constructor(private page: Page) {
    Logger.log('FIXTURE PAGE: Initializing AdvanceFixture locators');

    this.signupEmail = this.page.getByTestId('signup-email');
    this.signupSubmit = this.page.getByTestId('signup-submit');
    this.signedInAs = this.page.getByTestId('signed-in-as');
    this.storeCurrency = this.page.getByTestId('store-currency');

    Logger.log('FIXTURE PAGE: AdvanceFixture locators initialized');
  }
}
