import { test as pageTest, expect } from '@playwright/test';

import { practicePages } from '../utils/practicePage.utils';
import { Chat } from '../pages/chat';

export const test = pageTest.extend<{
  person: string;
  chat: Chat;
}>({

  person: ['John', { option: true }],

  page: async ({ page, person }, use, testInfo) => {

    testInfo.annotations.push({
      type: 'person',
      description: person
    });

    await page.goto(practicePages.parameterize());

    await page.getByLabel('User Name').fill(person);

    await page.getByText('Enter chat room').click();

    await use(page);
  },

  chat: async ({ page }, use) => {
    await use(new Chat(page));
  },

});

export { expect };