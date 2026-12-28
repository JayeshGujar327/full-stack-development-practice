const assert = require('node:assert/strict');
function unique(values){return [...new Set(values)];}
const result=unique(['Java','React','Java','SQL','React']);
assert.deepEqual(result,['Java','React','SQL']);
assert.deepEqual(unique([]),[]);
console.log(result.join(', '));
