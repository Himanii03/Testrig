// assignment 9 

import { test, expect } from '@playwright/test';
import { practicePage } from '../pages/practice-page9';

const people = [
  { name: 'Alice', expected: 'Hello, Alice!' },
  { name: 'Bob', expected: 'Hello, Bob!' },
  { name: 'Charlie', expected: 'Hello, Charlie!' },
];

for (const { name, expected } of people) {
  test(`greets ${name}`, async ({ page }) => {
    await page.goto(practicePage(`&name=${name}`));
    await expect(page.getByTestId('greeting')).toHaveText(expected);
  });
}


people.forEach(({ name, expected }) => {
  test.describe(`greeting ${name}`, () => {
    test.beforeEach(async ({ page }) => { await page.goto(practicePage(`&name=${name}`)); });
    test('shows the heading', async ({ page }) => {
      await expect(page.getByTestId('greeting')).toHaveText(expected);
    });
  });
});