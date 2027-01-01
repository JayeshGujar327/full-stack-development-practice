// Allow only the current editor to update a version. Run with Node 24. The server is local and temporary.
import { createServer } from 'node:http';
import { once } from 'node:events';
import assert from 'node:assert/strict';

let tag = '"v1"';
const server = createServer((req, res) => {
  if (req.method !== 'PUT') return res.writeHead(405, {Allow: 'PUT'}).end();
  // Compare before committing the change. A stale client must reload.
  if (req.headers['if-match'] !== tag) return res.writeHead(412).end();
  tag = '"v2"';
  res.writeHead(204, {ETag: tag}).end();
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const url = 'http://127.0.0.1:' + server.address().port + '/lesson';
  const save = () => fetch(url, {method: 'PUT', headers: {'If-Match': '"v1"'}});
  const first = await save();
  assert.equal(first.status, 204);
  assert.equal(first.headers.get('etag'), '"v2"');
  assert.equal((await save()).status, 412);
  console.log('HTTP checks passed');
} finally {
  server.close();
}
