//assignment 3


import { test, expect } from '../fixtures/fixtures';

test('checks out two products', async ({ loginPage, productsPage, cartPage }) => {
  await loginPage.login();

  await productsPage.addProduct('add-mug');
  await productsPage.addProduct('add-stickers');

  await productsPage.openCart();
  await cartPage.order();

  await expect(cartPage.confirmation).toBeVisible();
});
  
  
  
