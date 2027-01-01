// node --test reject.test.mjs. Ensure bad values never reach the store.
import {test} from 'node:test';
import assert from 'node:assert/strict';

async function enroll(seats, save) {
  if (!Number.isInteger(seats) || seats <= 0) throw new RangeError('Invalid seat count');
  return save(seats);
}
test('Invalid input has no side effects', async () => {
  const saved = [];
  // Await the rejection so the assertion completes before examining state.
  await assert.rejects(enroll(0, n => saved.push(n)), RangeError);
  assert.deepEqual(saved, []);
});
test('Valid input is saved exactly once', async () => {
  const saved = [];
  await enroll(2, n => saved.push(n));
  assert.deepEqual(saved, [2]);
});
