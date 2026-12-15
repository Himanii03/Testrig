
// assignment 6
import { test as base } from './baseFixture';
import { Logger } from '../utils/logger';

export const shopTest = base.extend<{ currency: string; saveLogs: void }, { forEachWorker: void }>({

  currency: ['USD', { option: true }],

  saveLogs: [async ({ page }, use) => {
    const logs: string[] = [];

    page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));

    await use();

    Logger.log(`BROWSER CONSOLE LOGS:\n${logs.join('\n')}`);
    Logger.log('FIXTURE SUCCESS: Browser console logs captured');

  }, { auto: true, box: true }],

  page: async ({ page, currency }, use) => {

    try {
      await page.goto(`/testing/fixtures-advanced/lab?a=${process.env.assigment_tok}&currency=${currency}`);

      Logger.log(`FIXTURE ACTION: Opened shop fixture with currency ${currency}`);

      await use(page);

    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      Logger.log(`FIXTURE FAILED: Shop setup for currency ${currency} | ${message}`);
      throw error;
    }
  },

  forEachWorker: [async (_, use) => {

    await use();

  }, { scope: 'worker', auto: true, title: 'worker setup' }],
});
