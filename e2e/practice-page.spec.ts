import { test, expect } from '../fixtures/annotation_fixture';

test.describe('annotations practice page', { tag: '@practice' }, () => {
  test.beforeEach(async ({ practicePage }) => {
    await practicePage.open();
  });

  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: { type: 'issue', description: 'SAVE10 gives 20% off' },
  }, async ({ practicePage }) => {
    test.fail();
    await practicePage.applyCoupon();
    await expect(practicePage.orderTotal).toHaveText('$72.00');
  });

  test('export CSV', { tag: '@regression' }, async ({ practicePage }) => {
    test.slow();
    await practicePage.exportCSV();
    await expect(practicePage.exportStatus)
      .toHaveText('Export ready', { timeout: 45_000 });
  });

  test.fixme('dark-mode export', async () => {});

  test('copy link', async ({ practicePage, browserName }) => {
    test.skip(browserName === 'webkit', 'Clipboard is not supported on WebKit');
    test.info().annotations.push({ type: 'browser', description: browserName });
    await practicePage.copyLink();
    await expect(practicePage.copyStatus).toHaveText('Link copied');
  });
});


