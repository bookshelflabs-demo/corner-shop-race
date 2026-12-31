import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCheckout } from '../src/checkout.js';
import { createGateway } from '../src/gateway.js';

const order = { id: 'order-1', amount: 3000 };

test('an order is charged', async () => {
  const gateway = createGateway();
  await createCheckout({ gateway }).pay(order);
  assert.equal(gateway.charges.length, 1);
});

test('a double click is charged once', async () => {
  const gateway = createGateway();
  const checkout = createCheckout({ gateway });
  await Promise.all([checkout.pay(order), checkout.pay(order)]);
  assert.equal(gateway.charges.length, 1);
});

test('a slow payment that is retried is charged once', async () => {
  let isFirstAnswer = true;
  const gateway = createGateway({ isSlow: () => isFirstAnswer && !(isFirstAnswer = false) });
  await createCheckout({ gateway }).pay(order);
  assert.equal(gateway.charges.length, 1);
});

test('a payment that failed can be tried again', async () => {
  let isSlow = true;
  const gateway = createGateway({ isSlow: () => isSlow });
  const checkout = createCheckout({ gateway });
  await assert.rejects(checkout.pay(order));
  isSlow = false;
  await checkout.pay(order);
  assert.equal(gateway.charges.length, 1);
});
