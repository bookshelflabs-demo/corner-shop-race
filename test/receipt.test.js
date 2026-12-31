import assert from 'node:assert/strict';
import { test } from 'node:test';
import { receiptLine } from '../src/receipt.js';

test('format a receipt line', () => assert.equal(receiptLine({ number: 7 }), 'Receipt 7'));
