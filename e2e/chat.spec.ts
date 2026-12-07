import { test, expect } from '../fixtures/parameterize_fixture';

test('welcomes the person', async ({ chat, person }) => {
  await expect(chat.chatWelcome).toContainText(person);
});