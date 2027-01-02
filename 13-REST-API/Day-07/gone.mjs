import {createServer} from 'node:http';
import {once} from 'node:events';
import assert from 'node:assert/strict';
const note = {title:'Java', pinned:true};
const api = createServer((req, res) => {
  // A tombstone is evidence of intentional removal. Unknown IDs lack it.
  const status = req.url === '/1' ? 200 : req.url === '/2' ? 410 : 404;
  res.writeHead(status, {'Content-Type':'application/json'}).end(JSON.stringify(status === 200 ? note : {status}));
});
api.listen(0, '127.0.0.1');
await once(api, 'listening');
const url = 'http://127.0.0.1:' + api.address().port;
try {
  for (const [id, expected] of [[1,200],[2,410],[3,404]])
    assert.equal((await fetch(url + '/' + id)).status, expected);
} finally {
  api.close();
}
