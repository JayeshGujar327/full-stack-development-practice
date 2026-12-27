const test=require('node:test');const assert=require('node:assert/strict');const sum=(a,b)=>a+b;test('adds two numbers',()=>assert.equal(sum(2,3),5));
