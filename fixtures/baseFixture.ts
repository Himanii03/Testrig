
import { test as base, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export const test = base.extend({

    page: async ({ page }, use) => {


        await use(page);

    }

});


test.beforeEach(async () => {
    Logger.info('TEST STARTED');
});


test.afterEach(async ({ }, testInfo) => {
    if (testInfo.status === 'failed') {
        Logger.fail('TEST FAILED');
    } else if (testInfo.status === 'timedOut') {
        Logger.fail('TEST FAILED: TIMEOUT');
    } else if (testInfo.status === 'passed') {
        Logger.pass('TEST PASSED');
    } else if (testInfo.status === 'skipped') {
        Logger.info('TEST SKIPPED');
    } else {
        Logger.info(`TEST STATUS: ${testInfo.status}`);
    }

    Logger.info('TEST FINISHED');
});

export { expect };
