// // //assignment 7 

// // import { test, expect } from '@playwright/test';

// // const practicePage = () => `/testing/framework-setup/login?a=${process.env.Advancedannotation_Token}`;

// // test.describe('charts', () => {
// //   test.skip(({ browserName }) => browserName !== 'chromium', 'Charts need Chromium');
// //   test.beforeEach(async ({ page }) => { await page.goto(practicePage()); });

// //   test('revenue chart shows 6 months', async ({ page }) => {
// //     await expect(page.getByTestId('chart-bar')).toHaveCount(6);
// //   });
// // });

// // test.describe('settings', () => {
// //   test.beforeEach(async ({ page, isMobile }) => {
// //     test.fixme(isMobile, 'Settings are not on mobile yet');
// //     await page.goto(practicePage());
// //   });

// //   test('turn on email alerts', async ({ page }) => {
// //     await page.getByTestId('setting-email').click();
// //     await expect(page.getByTestId('setting-email')).toBeChecked();
// //   });
// // });

// // test.describe('reports', {
// //   annotation: { type: 'category', description: 'report' },
// // }, () => {
// //   test.beforeEach(async ({ page }) => { await page.goto(practicePage()); });

// //   test('daily summary @fast', {
// //     annotation: [
// //       { type: 'issue', description: 'https://github.com/you/app/issues/58' },
// //       { type: 'owner', description: 'reports team' },
// //     ],
// //   }, async ({ page }) => {
// //     test.info().annotations.push({ type: '_runId', description: String(Date.now()) });
// //     await expect(page.getByTestId('report-daily')).toBeVisible();
// //   });

// //   test('full year report @slow', async ({ page }) => {
// //     await expect(page.getByTestId('report-year')).toBeVisible();
// //   });

// //   test.skip('export to PDF', async ({ page }) => {
// //   });
// // });


// import { test, expect } from '@playwright/test';

// const practicePage = () =>
//   `/testing/annotations-advanced/lab?a=${process.env.Advancedannotation_Token}`;

// // CHARTS
// test.describe('charts', {
//   tag: ['@charts', '@apps/advanced'],
// }, () => {

//   test.skip(
//     ({ browserName }) => browserName !== 'chromium',
//     'Charts need Chromium'
//   );

//   test.beforeEach(async ({ page }) => {
//     await page.goto(practicePage());
//   });

//   test('revenue chart shows 6 months', async ({ page }) => {
//     await expect(page.getByTestId('panel-charts')).toHaveCount(6);
//   });

// });

// // SETTINGS
// test.describe('settings', {
//   tag: ['@settings', '@apps/advanced'],
// }, () => {

//   test.beforeEach(async ({ page, isMobile }) => {
//     test.fixme(isMobile, 'Settings are not on mobile yet');
//     await page.goto(practicePage());
//   });

//   test('turn on email alerts', async ({ page }) => {
//     await page.getByTestId('setting-email').click();
//     await expect(page.getByTestId('setting-email')).toBeChecked();
//   });

// });

// // REPORTS
// test.describe('reports', {
//   tag: ['@reports', '@apps/advanced'],
//   annotation: {
//     type: 'category',
//     description: 'report',
//   },
// }, () => {

//   test.beforeEach(async ({ page }) => {
//     await page.goto(practicePage());
//   });

//   test('daily summary @fast', {
//     annotation: [
//       { type: 'issue', description: 'https://github.com/you/app/issues/58' },
//       { type: 'owner', description: 'reports team' },
//     ],
//   }, async ({ page }) => {

//     test.info().annotations.push({
//       type: '_runId',
//       description: String(Date.now()),
//     });

//     await expect(page.getByTestId('report-daily')).toBeVisible();
//   });

//   test('full year report @slow', async ({ page }) => {
//     await expect(page.getByTestId('report-year')).toBeVisible();
//   });

//   test.skip('export to PDF', async ({ page }) => {
//   });

// });



import { test, expect } from '@playwright/test';

const practicePage = () =>
  `/testing/annotations-advanced/lab?a=${process.env.Advancedannotation_Token}`;


test.describe('charts', {
  tag: ['@charts', '@apps/advanced'],
}, () => {

  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Charts need Chromium'
  );

  test.beforeEach(async ({ page }) => {
    await page.goto(practicePage());
  });

  test('revenue chart shows 6 months', async ({ page }) => {
    await expect(page.getByTestId('chart-bar')).toHaveCount(6);
  });

});


test.describe('settings', {
  tag: ['@settings', '@apps/advanced'],
}, () => {

  test.beforeEach(async ({ page }) => {
    test.fixme(
      test.info().project.use.isMobile === true,
      'Settings are not on mobile yet'
    );

    await page.goto(practicePage());
  });

  test('turn on email alerts', async ({ page }) => {
    await page.getByTestId('setting-email').click();

    await expect(page.getByTestId('setting-email')).toBeChecked();
  });

});


test.describe('reports', {
  tag: ['@reports', '@apps/advanced'],
  annotation: {
    type: 'category',
    description: 'report',
  },
}, () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(practicePage());
  });

  test('daily summary @fast', {
    annotation: [
      {
        type: 'issue',
        description: 'https://github.com/you/app/issues/58',
      },
      {
        type: 'owner',
        description: 'reports team',
      },
    ],
  }, async ({ page }) => {

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(page.getByTestId('report-daily')).toBeVisible();
  });

  test('full year report @slow', async ({ page }) => {
    await expect(page.getByTestId('report-year')).toBeVisible();
  });

  test.skip('export to PDF', async ({ page }) => {
  });

});
