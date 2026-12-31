// Preserve repeated form fields
// Use getAll because get returns only the first matching entry.
const assert = require('node:assert/strict')
const params = new URLSearchParams('topic=Spring+Boot&topic=SQL&empty=')
assert.deepEqual(params.getAll('topic'), ['Spring Boot','SQL'])
assert.equal(params.get('empty'), '')
assert.equal(params.get('missing'), null)
