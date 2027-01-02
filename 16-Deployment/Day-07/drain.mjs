import assert from 'node:assert/strict';
// Simulate a shutdown signal. Stop accepting work before closing resources.
let accepting = true, active = 0;
function start() {
  if (!accepting) throw Error('draining');
  active++;
  let done = false;
  return () => {
    // A timeout and a completion callback might both fire.
    if (!done) active--;
    done = true;
  };
}
const readyToClose = () => !accepting && active === 0;
const first = start(), second = start();
accepting = false;
assert.throws(start, /draining/);
first();
first();
assert.equal(readyToClose(), false);
second();
assert.equal(readyToClose(), true);
