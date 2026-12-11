import { test as pageTest, expect } from '@playwright/test';
import { AdvancedAnnotation } from '../pages/advancedannotation';

export const test = pageTest.extend<{
  advancedAnnotation: AdvancedAnnotation;
}>({
  advancedAnnotation: async ({ page }, use) => {
    await use(new AdvancedAnnotation(page));
  },
});

export { expect };
