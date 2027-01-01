// node canary.mjs. Decide locally whether to expand a release.
import assert from 'node:assert/strict';
function decide(requests, errors) {
  if (![requests, errors].every(Number.isSafeInteger) || errors < 0 || errors > requests)
    throw new RangeError('Invalid counters');
  // Low traffic cannot justify promotion. Exactly 2% is permitted.
  if (requests < 100) return 'wait';
  return errors / requests > 0.02 ? 'rollback' : 'promote';
}
assert.equal(decide(0, 0), 'wait');
assert.equal(decide(100, 2), 'promote');
assert.equal(decide(100, 3), 'rollback');
assert.throws(() => decide(2, 3), RangeError);
console.log(decide(200, 5));
