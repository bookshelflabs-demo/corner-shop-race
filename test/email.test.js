import assert from 'node:assert/strict';
import { test } from 'node:test';
import { email } from '../src/email.js';

test('check an email address', () => assert.equal(email('sam@example.com'), true));
