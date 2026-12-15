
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

        try {
            const response = await this.page.goto(
                practicePages.allure_report()
            );

            if (!response || !response.ok()) {
                throw new Error(
                    `Allure report page failed to load. HTTP Status: ${response?.status() ?? 'No response'
                    }`
                );
            }

            await this.checkoutHeading.waitFor({
                state: 'visible',
                timeout: 10000
            });

            Logger.log(
                'STEP PASSED: Allure report page opened successfully'
            );

        } catch (error) {
            Logger.log(
                `STEP FAILED: Allure report page failed to open. ${error instanceof Error ? error.message : String(error)
                }`
            );

            throw error;
        }
    }

    async verifyPracticePage() {
        Logger.log('STEP STARTED: Verifying Allure practice page URL');

        try {
            await expect(this.page).toHaveURL(
                /\/testing\/(annotations|allure-reports)\/lab(?:\?.*)?$/
            );

            Logger.log(
                'STEP PASSED: Allure practice page URL verified'
            );

        } catch (error) {
            Logger.log(
                `STEP FAILED: Allure practice page URL verification failed. ${error instanceof Error ? error.message : String(error)
                }`
            );

            throw error;
        }
    }

    async takeReceiptScreenshot() {
        Logger.log('STEP STARTED: Taking receipt screenshot');

        try {
            const screenshot = await this.page.screenshot({
                fullPage: true,
            });

            Logger.log('STEP PASSED: Receipt screenshot captured');

            return screenshot;

        } catch (error) {
            Logger.log(
                `STEP FAILED: Receipt screenshot failed. ${error instanceof Error ? error.message : String(error)
                }`
            );

            throw error;
        }
    }
}
