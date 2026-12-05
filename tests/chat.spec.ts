// // // assignment 9
import { test } from '../fixtures/fixture9';
import { expect } from '@playwright/test';
test('welcomes the person', async ({ page, person }) => {
  await expect(page.getByTestId('chat-welcome')).toContainText(person);
});

