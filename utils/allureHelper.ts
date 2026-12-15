
import * as allure from 'allure-js-commons';
import * as fs from 'fs/promises';

export class AllureHelper {
    static async addMetadata() {
        await allure.epic('E-Commerce');
        await allure.feature('Checkout');
        await allure.story('Order Placement');
        await allure.severity('critical');
        await allure.owner('Automation Team');
    }

    
    static async checkoutStep(
        callback: () => Promise<void>
    ) { await allure.step('Complete checkout process',callback);
    }

   
    static async nestedStep(stepName: string,callback: () => Promise<void>
    ) {await allure.step(stepName,callback);
    }

    
    static async attachScreenshot(screenshot: Buffer)
     {await allure.attachment('Checkout Receipt Screenshot',screenshot,{contentType: 'image/png',});
    }
    static async attachVideo(videoPath: string) {
        const video = await fs.readFile(videoPath);
        await allure.attachment('Test Execution Video',video,{
                contentType: 'video/webm',
                fileExtension: 'webm'
            }
        );
    }

} 
