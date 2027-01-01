// Advertise the supported operations on one resource. Run with Node 24. The server is local and temporary.
import { createServer } from 'node:http';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const server = createServer((req, res) => {
  // Share the Allow header between discovery and rejection.
  const headers = {Allow: 'GET, HEAD, OPTIONS'};
  switch (req.method) {
    case 'OPTIONS': return res.writeHead(204, headers).end();
    case 'HEAD':
    case 'GET': return res.writeHead(200).end('Java');
    default: res.writeHead(405, headers).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const url = 'http://127.0.0.1:' + server.address().port + '/lesson';
  const options = await fetch(url, {method:'OPTIONS'});
  assert.equal(options.status, 204);
  assert.equal(options.headers.get('allow'), 'GET, HEAD, OPTIONS');
  const denied = await fetch(url, {method:'DELETE'});
  assert.equal(denied.status, 405);
  assert.equal(denied.headers.get('allow'), options.headers.get('allow'));
  assert.equal(await (await fetch(url)).text(), 'Java');
  console.log('HTTP checks passed');
} finally {
  server.close();
}
