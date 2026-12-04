// assignment 10

import { test } from '../fixtures/timeouts';
import { expect } from '@playwright/test';

test('builds the sales report', async ({ signedIn: page }) => {
  await page.getByTestId('build-report').click();
  // takes 7 s: past the 5 s expect timeout
  await expect(page.getByTestId('report-status')).toHaveText('Report ready', { timeout: 10_000 });
});

test('exports the CSV', async ({ signedIn: page }) => {
  test.slow(); // takes 35 s: past the 30 s test timeout
  await page.getByTestId('export-csv').click();
  await expect(page.getByTestId('export-status')).toHaveText('Export finished', { timeout: 45_000 });
});



