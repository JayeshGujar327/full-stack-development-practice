// Check both ends of a score interval
// Adjacent invalid values catch accidental inclusion. Both endpoints must remain valid.
const test = require('node:test')
const assert = require('node:assert/strict')
const valid = n => Number.isInteger(n) && n >= 0 && n <= 100
for (const [n,expected] of [[-1,false],[0,true],[100,true],[101,false],[2.5,false]]) {
  test('score '+n, () => assert.equal(valid(n),expected))
}
