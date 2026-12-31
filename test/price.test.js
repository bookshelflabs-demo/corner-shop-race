import assert from 'node:assert/strict';
import { test } from 'node:test';
import { price } from '../src/price.js';

test('format a price in euro', () => assert.equal(price(3000), '€30.00'));
