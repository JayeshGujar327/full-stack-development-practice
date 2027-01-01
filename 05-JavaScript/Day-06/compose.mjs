// Return all failures, not just the first. Run: node compose.mjs
import assert from 'node:assert/strict';

const rules = [
  text => text.length >= 3 || 'too short',
  text => !text.includes('/') || 'no slash',
];
// Normalize once so every rule sees the same input.
function errors(title) {
  const text = title.trim();
  return rules.map(rule => rule(text)).filter(result => result !== true);
}
assert.deepEqual(errors(' / '), ['too short', 'no slash']);
assert.deepEqual(errors(' SQL '), []);
console.log(errors(' / '));
