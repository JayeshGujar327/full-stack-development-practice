// Bound deployment retries
// Retry temporary failures only. Inject a fake probe so the exercise needs no external service.
const assert = require('node:assert/strict')
function check(probe) {
  for (let attempt=1; attempt<=3; attempt++) {
    const status = probe()
    if (status === 200) return attempt
    if (status !== 503) throw Error('Unexpected response')
  }
  throw Error('Retry budget exhausted')
}
const sequence = [503,503,200]
assert.equal(check(()=>sequence.shift()),3)
assert.throws(()=>check(()=>403),/Unexpected/)
assert.throws(()=>check(()=>503),/exhausted/)
