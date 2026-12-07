import { test, expect } from '../fixtures/parallel_fixture';

test('create an order', async ({ orders }, testInfo) => {
  const id = `order-${testInfo.testId}`;
  testInfo.annotations.push({ type: 'order', description: id });
  await orders.open();
  await orders.createOrder(id);
  await expect(orders.orderResult).toHaveText(`Order ${id} created`);
});