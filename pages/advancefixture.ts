
import type { Page } from '@playwright/test';

export class AdvanceFixture {
  signupEmail;
  signupSubmit;
  signedInAs;
  storeCurrency;

  constructor(private page: Page) {
    this.signupEmail = this.page.getByTestId('signup-email');
    this.signupSubmit = this.page.getByTestId('signup-submit');
    this.signedInAs = this.page.getByTestId('signed-in-as');
    this.storeCurrency = this.page.getByTestId('store-currency');
  }
} 
