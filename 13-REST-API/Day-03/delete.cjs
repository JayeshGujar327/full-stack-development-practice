// Challenge: Return 204 for a successful removal and 404 for repeat attempts.
// Run node delete.cjs on Node 22+. Idempotence concerns the final state even when status codes differ.
const http = require('node:http');
const assert = require('node:assert/strict');
const tasks = new Map([['/tasks/1', {title:'Read', done:false}]]);
const server = http.createServer(async (req, res) => {
  const finish = (code, body) => {
    res.writeHead(code, {'Content-Type':'application/json'});
    res.end(JSON.stringify(body));
  };
  if (req.method === 'GET') return tasks.has(req.url) ? finish(200,tasks.get(req.url)) : finish(404);
  if (req.method !== 'DELETE') { res.setHeader('Allow','GET, DELETE'); return finish(405); }
  if (!tasks.delete(req.url)) return finish(404);
  finish(204);
});
server.listen(0, '127.0.0.1', async () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/tasks/1';
  try {
    assert.equal((await fetch(url)).status, 200);
    const result = await fetch(url, {method:'DELETE'});
    assert.equal(result.status, 204);
    assert.equal(await result.text(), '');
    assert.equal((await fetch(url, {method:'DELETE'})).status, 404);
    assert.equal((await fetch(url)).status, 404);
    console.log('DELETE checks passed');
  } finally { server.close(); }
});
