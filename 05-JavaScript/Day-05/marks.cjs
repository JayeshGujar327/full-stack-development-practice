// Reject partial numeric scores
// Check the whole string before conversion. Number alone would treat an empty string as zero.
const assert = require('node:assert/strict')
function score(raw) {
  const s = raw.trim()
  return /^\d+$/.test(s) && Number(s) <= 100 ? Number(s) : null
}
assert.deepEqual(['', ' 0 ', '95x', '101', '100'].map(score), [null,0,null,null,100])
