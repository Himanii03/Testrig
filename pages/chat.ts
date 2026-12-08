import type { Page,Locator  } from '@playwright/test';

export class Chat {
  chatWelcome:Locator ;

  constructor(private page: Page) {
    this.chatWelcome = this.page.getByTestId('chat-welcome');
  }
} 