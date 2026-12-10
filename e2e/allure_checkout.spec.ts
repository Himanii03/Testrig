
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
        test.afterEach(async ({ allurePage }, testInfo) => {
            if (testInfo.status === 'failed') {
                const screenshot = await allurePage.takeReceiptScreenshot();
                await AllureHelper.attachScreenshot(screenshot);
            }
        
        });
        test.afterEach(async ({ page }) => {
            const video = page.video();
        
            if (video) {const videoPath = await video.path();
                await AllureHelper.attachVideo(videoPath);
            }
        });

}); 
});
