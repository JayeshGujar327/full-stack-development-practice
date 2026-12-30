// Keep only the newest revision of each task. Prefer the first on ties.
// Map preserves first-seen order even when a later value replaces an entry.
const assert = require('node:assert/strict');
function merge(...feeds) {
  const result = new Map();
  for (const item of feeds.flat()) {
    const old = result.get(item.id);
    if (!old || old.rev < item.rev) result.set(item.id, item);
  }
  return [...result.values()];
}
const a = {id:1, rev:2}, b = {id:2, rev:1}, c = {id:1, rev:3};
assert.deepEqual(merge([a,b],[c,a]),[c,b]);
console.log(merge([a,b],[c,a]));
