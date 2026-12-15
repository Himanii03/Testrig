
import { test as pageTest, expect } from './baseFixture';
import { Logger } from '../utils/logger';

import { practicePages } from '../pages/practice_page';
import { Chat } from '../pages/chat';

export const test = pageTest.extend<{
  person: string;
  chat: Chat;
}>({

  person: ['John', { option: true }],

  page: async ({ page, person }, use) => {

    try {
      await page.goto(practicePages.parameterize());
      await page.getByLabel('User Name').fill(person);
      await page.getByText('Enter chat room').click();

      Logger.log(`FIXTURE ACTION: Entered chat room for ${person}`);

      await use(page);

    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Logger.log(`FIXTURE FAILED: Parameterized chat setup | ${message}`);
      throw error;
    }
  },

  chat: async ({ page }, use) => {
    await use(new Chat(page));
  },

});

export { expect };
