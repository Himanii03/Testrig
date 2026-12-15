
import { test as base, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export const test = base.extend({

    page: async ({ page }, use) => {

        Logger.info('FIXTURE ACTION: Initializing orders fixture');

        await use(page);

    }

});


test.beforeEach(async () => {
    Logger.info('TEST STARTED');
});


test.afterEach(async ({ }, testInfo) => {

    const errorMessage: string = String(
        testInfo.error?.message || 'Unknown error'
    );

    Logger.logTestResult(
        testInfo.status,
        errorMessage
    );

});

export { expect };
