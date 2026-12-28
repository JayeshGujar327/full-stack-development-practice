const test=require('node:test');const assert=require('node:assert/strict');
function divide(a,b){if(b===0)throw new RangeError('Zero divisor');return a/b;}
test('valid quotient',()=>assert.equal(divide(8,2),4));
test('zero rejected',()=>assert.throws(()=>divide(8,0),{name:'RangeError',message:'Zero divisor'}));
