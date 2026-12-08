import { test, expect } from '../fixtures/advancedannotation_fixture';

test.describe('charts', {
  tag: ['@charts', '@apps/advanced'],
}, () => {

  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Charts need Chromium'
  );

  test.beforeEach(async ({ advancedAnnotation }) => {
    await advancedAnnotation.open();
  });

  test('revenue chart shows 6 months', async ({ advancedAnnotation }) => {
    await expect(advancedAnnotation.chartBar).toHaveCount(6);
  });

});

test.describe('settings', {
  tag: ['@settings', '@apps/advanced'],
}, () => {

  test.beforeEach(async ({ advancedAnnotation }) => {
    test.fixme(
      test.info().project.use.isMobile === true,
      'Settings are not on mobile yet'
    );

    await advancedAnnotation.open();
  });

  test('turn on email alerts', async ({ advancedAnnotation }) => {
    await advancedAnnotation.turnOnEmailAlerts();

    await expect(advancedAnnotation.settingEmail).toBeChecked();
  });

});

test.describe('reports', {
  tag: ['@reports', '@apps/advanced'],
  annotation: {
    type: 'category',
    description: 'report',
  },
}, () => {

  test.beforeEach(async ({ advancedAnnotation }) => {
    await advancedAnnotation.open();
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
  }, async ({ advancedAnnotation }) => {

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(advancedAnnotation.reportDaily).toBeVisible();
  });

  test('full year report @slow', async ({ advancedAnnotation }) => {
    await expect(advancedAnnotation.reportYear).toBeVisible();
  });

  test.skip('export to PDF', async ({ page }) => {
  });

});
