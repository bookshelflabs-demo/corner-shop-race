import assert from 'node:assert/strict';
import { test } from 'node:test';
import { discount } from '../src/discount.js';

test('round a discount down', () => assert.equal(discount(999), 899));
