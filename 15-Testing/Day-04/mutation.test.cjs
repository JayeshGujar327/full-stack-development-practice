'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
// Freeze both levels. An in-place edit fails immediately in strict mode.
function finish(rows,id) {
  return rows.map(row => row.id === id ? {...row,done:true} : row);
}
const rows = Object.freeze([Object.freeze({id:1,done:false}),Object.freeze({id:2,done:false})]);
test('updates a copy', () => {
  assert.equal(finish(rows,1)[0].done,true);
  assert.equal(rows[0].done,false);
});
test('shares untouched rows', () => assert.equal(finish(rows,1)[1],rows[1]));
