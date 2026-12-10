
import type { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { practicePages } from './practice_page';

export class AllureReport {checkoutHeading: Locator;
    constructor(private page: Page) {
        this.checkoutHeading =this.page.getByTestId('heading');
    }
 async open()  
    { await this.page.goto(practicePages.allure_report());
 
    }

 

    async verifyPracticePage() {
        await expect(this.page).toHaveURL(/\/testing\/(annotations|allure-reports)\/lab(?:\?.*)?$/);
    }
     

    
    async takeReceiptScreenshot() { return await this.page.screenshot({fullPage: true,});

    }

}
