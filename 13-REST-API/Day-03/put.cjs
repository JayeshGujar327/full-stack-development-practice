// Challenge: Replace an existing record and reject incomplete payloads.
// Run node put.cjs on Node 22+. Two identical requests must leave identical state.
const http = require('node:http');
const assert = require('node:assert/strict');
const tasks = new Map([['/tasks/1', {title:'Read', done:false}]]);
const server = http.createServer(async (req, res) => {
  const finish = (code, body) => {
    res.writeHead(code, {'Content-Type':'application/json'});
    res.end(JSON.stringify(body));
  };
  if (req.method !== 'PUT') { res.setHeader('Allow','PUT'); return finish(405); }
  if (!tasks.has(req.url)) return finish(404);
  let raw = '';
  for await (const chunk of req) raw += chunk;
  let value;
  try { value = JSON.parse(raw); } catch { return finish(400); }
  if (typeof value?.title !== 'string' || !value.title.trim() ||
      typeof value.done !== 'boolean') return finish(422);
  const replacement = {title:value.title.trim(), done:value.done};
  tasks.set(req.url, replacement);
  finish(200, replacement);
});
server.listen(0, '127.0.0.1', async () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/tasks/1';
  try {
    const put = body => fetch(url, {method:'PUT', headers:{'Content-Type':'application/json'}, body});
    const desired = {title:'Test',done:true};
    for (let i=0; i<2; i++) {
      const response = await put(JSON.stringify(desired));
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), desired);
    }
    assert.equal((await put('{')).status, 400);
    assert.equal((await put('{}')).status, 422);
    assert.deepEqual(tasks.get('/tasks/1'), desired);
    console.log('PUT checks passed');
  } finally { server.close(); }
});
