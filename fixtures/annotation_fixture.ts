
import { test as pageTest, expect } from './baseFixture';
import { PracticePage } from '../pages/annotationPage';

export const test = pageTest.extend<{
  practicePage: PracticePage;
}>({
  practicePage: async ({ page }, use) => {
    await use(new PracticePage(page));
  },
});

export { expect };
