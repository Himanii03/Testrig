// // //assignment 3

// import { test as base, expect } from '@playwright/test';

// import { LoginPage } from '../pages/Loginpage';
// import { ProductsPage } from '../pages/productspage';
// import { CartPage } from '../pages/cartpage';

// export const test = base.extend<{
//   loginPage: LoginPage;
//   productsPage: ProductsPage;
//   cartPage: CartPage;
// }>({
//   loginPage: async ({ page }, use) => {
//     const loginPage = new LoginPage(page);
//     await use(loginPage);
//   },

//   productsPage: async ({ page }, use) => {
//     const productsPage = new ProductsPage(page);
//     await use(productsPage);
//   },

//   cartPage: async ({ page }, use) => {
//     const cartPage = new CartPage(page);
//     await use(cartPage);
//   },
// });

// export { expect };


// // assignment 9 

import { test as base } from '@playwright/test';
export type TestOptions = { person: string };
export const test = base.extend<TestOptions>({
  person: ['John', { option: true }],
  page: async ({ page, person }, use, testInfo) => {
    testInfo.annotations.push({ type: 'person', description: person });
    await page.goto(practicePage());
    await page.getByLabel('User Name').fill(person);
    await page.getByText('Enter chat room').click();
    await use(page);
  },
});

