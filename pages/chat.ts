
import type { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/logger';

export class Chat {
  chatWelcome: Locator;

  constructor(private page: Page) {

    this.chatWelcome = this.page.getByTestId('chat-welcome');

  }

  async verifyPageLoaded() {
    Logger.log('STEP STARTED: Verifying chat page');

    try {
      await this.chatWelcome.waitFor({
        state: 'visible',
        timeout: 10000
      });

      Logger.log('STEP PASSED: Chat page loaded successfully');

    } catch (error) {
      Logger.log(
        `STEP FAILED: Chat page failed to load. ${error instanceof Error ? error.message : String(error)
        }`
      );

      throw error;
    }
  }
}
