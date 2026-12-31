// Simulated traffic: 1,000 orders, some clicked twice, some met by a slow payment provider.
import { createCheckout } from '../src/checkout.js';
import { createGateway } from '../src/gateway.js';

const slowOnce = new Set();
const gateway = createGateway({
  isLate: (orderId) => Number(orderId.split('-')[1]) % 23 === 0 && !slowOnce.has(orderId) && Boolean(slowOnce.add(orderId)),
});
const checkout = createCheckout({ gateway });

const orders = Array.from({ length: 1000 }, (_, index) => ({ id: `order-${index + 1}`, amount: 3000 }));
await Promise.all(orders.flatMap((order, index) => (index % 11 === 0 ? [checkout.pay(order), checkout.pay(order)] : [checkout.pay(order)])));

const chargedTwice = gateway.charges.length - orders.length;
console.log(JSON.stringify({ orders: orders.length, charges: gateway.charges.length, chargedTwice }));
