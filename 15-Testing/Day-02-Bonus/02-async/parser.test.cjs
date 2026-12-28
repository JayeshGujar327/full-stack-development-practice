const test=require('node:test');const assert=require('node:assert/strict');
async function parse(text){return JSON.parse(text);}
test('valid JSON',async()=>assert.deepEqual(await parse('{"ok":true}'),{ok:true}));
test('invalid JSON',async()=>assert.rejects(parse('{"bad"'),SyntaxError));
