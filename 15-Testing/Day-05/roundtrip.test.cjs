// Test a query string round trip
// Check decoded values rather than exact encoding. A literal plus must survive alongside spaces.
const test = require('node:test')
const assert = require('node:assert/strict')
function roundTrip(text) {
  const encoded = new URLSearchParams({title:text}).toString()
  return new URLSearchParams(encoded).get('title')
}
test('reserved characters',()=>assert.equal(roundTrip('C++ & SQL=1'),'C++ & SQL=1'))
test('Unicode',()=>assert.equal(roundTrip('पुणे ✓'),'पुणे ✓'))
