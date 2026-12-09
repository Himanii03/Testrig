
import { test, expect } from '../fixtures/allure_fixture';
import { AllureHelper } from '../utils/allureHelper';
test('Verify checkout receipt', async ({ allurePage }) => {
    await AllureHelper.addMetadata();
    await AllureHelper.checkoutStep(async () => {
        await AllureHelper.nestedStep('Open checkout practice page',async () => {
            await allurePage.open();
            await allurePage.verifyPracticePage();
         }
        );
        await AllureHelper.nestedStep('Complete checkout and verify receipt',async () => {
                const screenshot =await allurePage.takeReceiptScreenshot();
                await AllureHelper.attachScreenshot(screenshot);
            }
        );
    });
}); 
