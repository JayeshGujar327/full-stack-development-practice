// Simulate an artifact download. Compare against a trusted build digest.
// In a release pipeline, obtain the expected digest independently of the download.
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
const digest = data => createHash('sha256').update(data).digest('hex');
const build = Buffer.from('lesson bundle v1');
const expected = digest(build);
function verify(bytes) {
  if (digest(bytes) !== expected) throw Error('Release blocked');
}
verify(Buffer.from(build));
assert.throws(() => verify(Buffer.from('incomplete')), /blocked/);
console.log('Original accepted, damaged copy rejected');
