import test from 'node:test';
import assert from 'node:assert/strict';
// Retry a read once for a timeout. Preserve unrelated errors.
async function read(load) {
  try { return await load(); }
  catch (error) {
    if (error.code !== 'TIMEOUT') throw error;
    return load();
  }
}
test('second timeout escapes', async () => {
  let calls = 0;
  await assert.rejects(read(async () => {
    calls++;
    throw Object.assign(Error('slow'), {code:'TIMEOUT'});
  }), /slow/);
  assert.equal(calls, 2);
});
test('do not repeat forbidden reads', async () => {
  let calls = 0;
  await assert.rejects(read(() => { calls++; throw Error('forbidden'); }), /forbidden/);
  assert.equal(calls, 1);
});
