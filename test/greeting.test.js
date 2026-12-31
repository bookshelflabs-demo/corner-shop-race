import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting } from '../src/greeting.js';

test('greet a returning customer', () => assert.equal(greeting('Elin'), 'Welcome back, Elin'));
