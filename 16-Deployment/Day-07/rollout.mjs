import assert from 'node:assert/strict';
// History runs oldest to newest. Skip builds that cannot read the current schema.
function rollback(history, schema) {
  return history.findLast(build => build.healthy &&
    build.min <= schema && schema <= build.max)?.id ?? null;
}
const history = [
  {id:'a', healthy:true, min:1, max:3},
  {id:'b', healthy:true, min:1, max:2},
  {id:'c', healthy:false, min:3, max:4}
];
assert.equal(rollback(history, 3), 'a');
assert.equal(rollback(history, 2), 'b');
assert.equal(rollback(history, 4), null);
