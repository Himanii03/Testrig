// assignment 9 

import fs from 'fs';
import path from 'path';

import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { practicePage } from '../pages/practice-page9';
const records = parse(
  fs.readFileSync(path.join(__dirname, '..', 'test_data', 'coupons.csv')),
  { columns: true, skip_empty_lines: true }
);
for (const rec of records) {
  test(`coupon ${rec.code}`, async ({ page }) => {
    await page.goto(practicePage());
    await page.getByTestId('coupon-code').fill(rec.code);
    await page.getByTestId('coupon-apply').click();
    await expect(page.getByTestId('coupon-result')).toHaveText(rec.expected);
  });
}

