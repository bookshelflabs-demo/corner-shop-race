export function createCheckout({ gateway, attempts = 3 }) {
  async function charge(order) {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await gateway.charge({ orderId: order.id, amount: order.amount, idempotencyKey: order.id });
      } catch (error) {
        if (error.code !== 'TIMEOUT' || attempt === attempts) throw error;
      }
    }
  }
  const running = new Map();
  return {
    pay(order) {
      if (!running.has(order.id)) running.set(order.id, charge(order).finally(() => running.delete(order.id)));
      return running.get(order.id);
    },
  };
}
