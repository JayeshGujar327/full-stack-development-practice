// Challenge: Send a completion message exactly once when progress reaches 100.
// Run node --test notify.test.cjs on Node 22+. Inject a recording mock to avoid real messages.
const test = require('node:test');
const assert = require('node:assert/strict');
function notify(before, after, send) {
  if (before < 100 && after === 100) send('Course complete');
}
test('completion triggers one message', t => {
  const send = t.mock.fn();
  notify(90, 100, send);
  notify(100, 100, send);
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(send.mock.calls[0].arguments, ['Course complete']);
});
test('incomplete progress stays silent', t => {
  const send = t.mock.fn();
  notify(70, 90, send);
  assert.equal(send.mock.callCount(), 0);
});
