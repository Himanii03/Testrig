// // //assignment 4

// import { test, expect } from '@playwright/test';

// test.describe('annotations practice page', { tag: '@practice' }, () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto(`/testing/annotations/lab?a=${process.env.ASSIGNMENT_TOKEN}`);
//   });

//   test('SAVE10 takes 10% off', {
//     tag: '@smoke',
//     annotation: { type: 'issue', description: 'SAVE10 gives 20% off' },
//   }, async ({ page }) => {
//     test.fail(); // known bug
//     await page.getByTestId('coupon-input').fill('SAVE10');
//     await page.getByTestId('coupon-apply').click();
//     await expect(page.getByTestId('order-total')).toHaveText('$72.00');
//   });

//   test('export CSV', { tag: '@regression' }, async ({ page }) => {
//     test.slow(); // 90 s instead of 30 s
//     await page.getByTestId('export-button').click();
//     await expect(page.getByTestId('export-status'))
//       .toHaveText('Export ready', { timeout: 45_000 });
//   });

//   test.fixme('dark-mode export', async () => {});

//   test('copy link', async ({ page, browserName }) => {
//     test.skip(browserName === 'webkit', 'Clipboard is not supported on WebKit');
//     test.info().annotations.push({ type: 'browser', description: browserName });
//     await page.getByTestId('copy-link').click();
//     await expect(page.getByTestId('copy-status')).toHaveText('Link copied');
//   });
// });


// // assignment 6

// // test('sign up with the worker account', async ({ page, account }) => {
// //     await page.getByTestId('signup-email').fill(account.email);
// //     await page.getByTestId('signup-submit').click();
// //     await expect(page.getByTestId('signed-in-as')).toHaveText(account.email);
// //   });
  
// //   test('prices use the project currency', async ({ page, currency }) => {
// //     await expect(page.getByTestId('store-currency')).toHaveText(currency);
// //   });


// //assignment 9
export const practicePage = (q = '') => `/testing/parameterize/lab?a=${process.env.ASSIGNMENT_TOKEN}${q}`;


// // assignment 10 
// export const practicePage = () => `/testing/timeouts/lab?a=${process.env.ASSIGNMENT_TOKEN}`;

// // tests/fixtures.ts — sign-in takes 3 s, so the fixture gets its own timeout
// import { test as base, type Page } from '@playwright/test';
// import { practicePage } from './practice-page';
// export const test = base.extend<{ signedIn: Page }>({
//   signedIn: [async ({ page }, use) => {
//     await page.goto(practicePage());
//     await page.getByTestId('sign-in').click();
//     await page.getByText('Signed in as tester').waitFor({ timeout: 5_000 });
//     await use(page);
//   }, { timeout: 20_000 }],
// });



