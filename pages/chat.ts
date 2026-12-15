
import type { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/logger';

export class Chat {
  chatWelcome: Locator;

  constructor(private page: Page) {
    this.chatWelcome = this.page.getByTestId('chat-welcome');

    Logger.log('CHAT PAGE: Chat welcome locator initialized');
  }
}
