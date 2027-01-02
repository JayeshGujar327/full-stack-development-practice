// Treat stored data as untrusted. Keep malformed JSON separate from old schemas.
import assert from 'node:assert/strict';
function restore(raw) {
  if (raw === null) return 'missing';
  let draft;
  try { draft = JSON.parse(raw); }
  catch (e) {
    if (e instanceof SyntaxError) return 'corrupt';
    throw e;
  }
  return draft?.version === 1 && typeof draft.text === 'string'
    ? draft.text : 'unsupported';
}
assert.equal(restore(null), 'missing');
assert.equal(restore('{'), 'corrupt');
assert.equal(restore('{}'), 'unsupported');
assert.equal(restore('{"version":1,"text":""}'), '');
