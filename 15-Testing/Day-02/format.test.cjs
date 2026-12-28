const test = require('node:test');
const assert = require('node:assert/strict');
const format = text => text.trim().replace(/\s+/g,' ').toLowerCase();
for(const [input,expected] of [[' JAVA ','java'],['A   B','a b'],['',''],['React','react']]){
  test(JSON.stringify(input),()=>assert.equal(format(input),expected));
}
