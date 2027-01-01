// node --test normalize.test.mjs. Cleaning twice should not change the result.
import {test} from 'node:test';
import assert from 'node:assert/strict';
const clean = text => text.trim().replace(/\s+/gu, ' ');

// Check exact outputs too: even a constant function is idempotent.
for (const [raw, expected] of [['  Core\t Java ', 'Core Java'], ['\n ', ''], ['SQL', 'SQL']]) {
  test('Normalize ' + JSON.stringify(raw), () => {
    assert.equal(clean(raw), expected);
    assert.equal(clean(clean(raw)), clean(raw));
  });
}
