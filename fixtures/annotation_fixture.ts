import { test as pageTest, expect } from '@playwright/test';
import { PracticePage } from '../pages/annotationpage';

export const test = pageTest.extend<{
  practicePage: PracticePage;
}>({
  practicePage: async ({ page }, use) => {
    await use(new PracticePage(page));
  },
});

export { expect };
