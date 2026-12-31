// A stand-in for a payment provider. Like a real one, it charges once per idempotency key.
export function createGateway({ isSlow = () => false } = {}) {
  const receipts = new Map();
  const charges = [];
  return {
    charges,
    async charge({ orderId, amount, idempotencyKey }) {
      if (!receipts.has(idempotencyKey)) {
        charges.push({ orderId, amount });
        receipts.set(idempotencyKey, { orderId, amount, number: charges.length });
      }
      await new Promise((resolve) => setImmediate(resolve));
      if (isSlow(orderId)) {
        throw Object.assign(new Error('the payment provider did not answer in time'), { code: 'TIMEOUT' });
      }
      return receipts.get(idempotencyKey);
    },
  };
}
