
import type { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { practicePages } from './practice_page';
import { Logger } from '../utils/logger';

export class AllureReport {
    checkoutHeading: Locator;

    constructor(private page: Page) {
        this.checkoutHeading = this.page.getByTestId('heading');
    }

    async open() {
        Logger.log('STEP STARTED: Opening Allure report page');

        await this.page.goto(practicePages.allure_report());

        Logger.log('STEP PASSED: Allure report page opened successfully');
    }

    async verifyPracticePage() {
        Logger.log('STEP STARTED: Verifying Allure practice page URL');

        await expect(this.page).toHaveURL(/\/testing\/(annotations|allure-reports)\/lab(?:\?.*)?$/);

        Logger.log('STEP PASSED: Allure practice page URL verified');
    }

    async takeReceiptScreenshot() {
        Logger.log('STEP STARTED: Taking receipt screenshot');

        const screenshot = await this.page.screenshot({
            fullPage: true,
        });

        Logger.log('STEP PASSED: Receipt screenshot captured');

        return screenshot;
    }
}
