import assert from 'node:assert/strict';
import { test } from 'node:test';
import { delivery } from '../src/delivery.js';

test('free delivery over fifty euro', () => assert.equal(delivery(6000), 0));
