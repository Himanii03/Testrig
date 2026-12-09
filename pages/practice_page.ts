export const practicePages = {
    
    CrossBrowser :()=>
        `/testing/cross-browser/shop?a=${process.env.Crossbrowser_TOKEN}`,

    parallel: () =>
        `/testing/parallel-runs/lab?a=${process.env.Parallel_TOKEN}`,

    parameterize: (q = '') =>
        `/testing/parameterize/lab?a=${process.env.Parameterised_Token}${q}`,

    timeouts: () =>
        `/testing/timeouts/lab?a=${process.env.Timeout_TOKEN}`,

    globalSetup: (q = '') =>
        `/testing/global-setup/lab?a=${process.env.Global_TOKEN}${q}`,

    advancedAnnotation: () =>
         `/testing/annotations-advanced/lab?a=${process.env.Advancedannotation_Token}`,    
    
    Login :()=>
       `/testing/framework-setup/login?a=${process.env.ASSIGNMENT_TOKEN}`,
    
    objectPage:()=>
         `/testing/page-objects/shop?a=${process.env.pageobject_Token}`,

     annotationPage :()=>
        `/testing/annotations/lab?a=${process.env.Annotation_Token}`,
    allure_report:()=>
        `/testing/allure-reports/lab?a=${process.env.Allure_TOKEN}`,

}; 
