// // assignment 9 

import { test as base } from '@playwright/test';
import { practicePage } from '../pages/practice-page9';

export type TestOptions = { person: string };
export const test = base.extend<TestOptions>({
  person: ['John', { option: true }],
  page: async ({ page, person }, use, testInfo) => {
    testInfo.annotations.push({ type: 'person', description: person });
    await page.goto(practicePage());
    await page.getByLabel('User Name').fill(person);
    await page.getByText('Enter chat room').click();
    await use(page);
  },
});