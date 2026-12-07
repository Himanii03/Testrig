import type { Page } from '@playwright/test';

export class EnvLogin {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(`/testing/framework-setup/login?a=${process.env.ASSIGNMENT_TOKEN}`);
  }

  async signIn() {
    await this.page.getByTestId('env-email').fill(process.env.DEMO_EMAIL!);
    await this.page.getByTestId('env-password').fill(process.env.DEMO_PASSWORD!);
    await this.page.getByTestId('env-submit').click();
  }

  get success() {
    return this.page.getByTestId('env-success');
  }
}