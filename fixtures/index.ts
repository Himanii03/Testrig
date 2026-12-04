// assignment 6

import { mergeTests } from '@playwright/test';
export const test = mergeTests(authTest, shopTest);
export { expect } from '@playwright/test';