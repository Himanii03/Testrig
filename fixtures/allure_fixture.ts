
import { test as base, expect } from './baseFixture';
import { AllureReport } from '../pages/allure_page';

type MyFixtures = {
    allurePage: AllureReport;
};

export const test = base.extend<MyFixtures>({
    allurePage: async ({ page }, use) => {
        const allurePage = new AllureReport(page);
        await use(allurePage);
    },
});

export { expect };
