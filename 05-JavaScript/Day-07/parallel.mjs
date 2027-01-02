// allSettled keeps input order, so rejected positions identify retry candidates.
import assert from 'node:assert/strict';
async function failedIds(ids, save) {
  const results = await Promise.allSettled(ids.map(async id => save(id)));
  return ids.filter((_, i) => results[i].status === 'rejected');
}
const failed = await failedIds([3, 5, 8], id => {
  if (id === 5) throw Error('offline');
  return Promise.resolve(id);
});
assert.deepEqual(failed, [5]);
