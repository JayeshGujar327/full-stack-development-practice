import test from 'node:test';
import assert from 'node:assert/strict';
// Inject time so the exact expiry boundary is reproducible without waiting.
function cache(now, ttl, load) {
  let expires = -Infinity, value;
  return () => {
    const time = now();
    if (time >= expires) {
      value = load();
      expires = time + ttl;
    }
    return value;
  };
}
test('use the cached copy until expiry', () => {
  let time = 0, calls = 0;
  const get = cache(() => time, 10, () => ++calls);
  assert.equal(get(), 1);
  time = 9;
  assert.equal(get(), 1);
  time = 10;
  assert.equal(get(), 2);
});
