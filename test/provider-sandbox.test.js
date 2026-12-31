import { test } from 'node:test';

// Stands in for the slow part of a real test suite: a fixed two-minute wait.
test('the payment provider sandbox answers', async () => {
  await new Promise((resolve) => setTimeout(resolve, 120_000));
});
