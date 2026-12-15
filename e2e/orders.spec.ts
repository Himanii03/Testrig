
import { test, expect } from '../fixtures/parallel_fixture';

test('create an order', async ({ orders }) => {

  const id = `order-${Date.now()}`;

  await orders.open();
  await orders.createOrder(id);

  await expect(orders.orderResult).toHaveText(`Order ${id} created`);

});
