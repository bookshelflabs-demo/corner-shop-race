import assert from 'node:assert/strict';
import { test } from 'node:test';
import { basket } from '../src/basket.js';

test('add up a basket', () => assert.equal(basket([{ amount: 1800 }, { amount: 1200 }]), 3000));
