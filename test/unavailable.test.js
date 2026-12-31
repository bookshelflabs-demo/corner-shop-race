import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCheckout } from '../src/checkout.js';
import { createGateway } from '../src/gateway.js';

test('a provider that never answers is reported', async () => {
  const gateway = createGateway({ isSlow: () => true });
  await assert.rejects(createCheckout({ gateway }).pay({ id: 'order-9', amount: 3000 }));
});
