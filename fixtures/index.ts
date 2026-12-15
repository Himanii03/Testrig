// assignment 6
import { mergeTests, expect } from '@playwright/test';
import { authTest } from './auth';
import { shopTest } from './shop';

export const test = mergeTests(authTest, shopTest);
export { expect };