// Challenge: Display a placeholder for absent scores while retaining zero.
// Run node --test score.test.cjs. Replace ?? with || to reproduce the original zero-score bug.
const test = require('node:test');
const assert = require('node:assert/strict');
function displayScore(score) {
  return String(score ?? 'Pending');
}
test('zero is an actual score', () => assert.equal(displayScore(0), '0'));
test('missing values are pending', () => {
  assert.equal(displayScore(null), 'Pending');
  assert.equal(displayScore(undefined), 'Pending');
});
test('ordinary values still render', () => assert.equal(displayScore(85), '85'));
