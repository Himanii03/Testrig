import { test, expect } from '../fixtures/parallel_fixture';

test.describe('checkout', () => {
  test.describe.configure({ mode: 'serial' });

  test('cart is ready', async ({ checkout }) => {
    await checkout.open();
    await expect(checkout.checkoutCart).toHaveText('Ready');
  });

  test('payment goes through', async ({ checkout }) => {
    await checkout.open();
    await checkout.pay();
    await expect(checkout.checkoutPayment).toHaveText('Paid');
  });

  test('order is confirmed', async ({ checkout }) => {
    await checkout.open();
    await expect(checkout.checkoutConfirm).toHaveText('Confirmed');
  });
});