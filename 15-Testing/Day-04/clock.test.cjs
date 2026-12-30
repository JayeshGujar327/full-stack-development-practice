'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
// Replace wall time with a function so the exact expiry instant is reproducible.
function active(expiry, now = Date.now) { return now() < expiry; }
test('valid before deadline', () => assert.ok(active(100, () => 99)));
test('expired at deadline', () => assert.equal(active(100, () => 100),false));
