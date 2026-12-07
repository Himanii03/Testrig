import type { Page } from '@playwright/test';

export class Chat {
  constructor(private page: Page) {}

  get chatWelcome() {
    return this.page.getByTestId('chat-welcome');
  }
}