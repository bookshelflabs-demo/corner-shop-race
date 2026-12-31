import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stock } from '../src/stock.js';

test('say when stock is low', () => assert.equal(stock(2), 'low'));
