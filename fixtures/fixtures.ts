// // //assignment 3

import { test as pageTest, expect } from '@playwright/test';

import { LoginPage } from '../pages/Loginpage';
import { ProductsPage } from '../pages/productspage';
import { CartPage } from '../pages/cartpage';

export const test = pageTest.extend<{
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect };



