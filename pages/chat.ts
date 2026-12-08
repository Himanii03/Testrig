import type { Page } from '@playwright/test';

export class Chat {
  chatWelcome;

  constructor(private page: Page) {
    this.chatWelcome = this.page.getByTestId('chat-welcome');
  }
} 