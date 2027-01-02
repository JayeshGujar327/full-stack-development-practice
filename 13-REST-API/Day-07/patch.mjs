import {createServer} from 'node:http';
import {once} from 'node:events';
import assert from 'node:assert/strict';
const note = {title:'Java', pinned:true};
const api = createServer((req, res) => {
  if (req.method !== 'PATCH') return res.writeHead(405, {Allow:'PATCH'}).end();
  let raw = '';
  req.setEncoding('utf8');
  req.on('data', chunk => raw += chunk);
  req.on('end', () => {
    let patch;
    try { patch = JSON.parse(raw); }
    catch { return res.writeHead(400).end(); }
    // Only title can change. Never spread the entire request over the record.
    if (typeof patch?.title !== 'string' || !patch.title.trim())
      return res.writeHead(422).end();
    note.title = patch.title.trim();
    res.writeHead(200, {'Content-Type':'application/json'}).end(JSON.stringify(note));
  });
});
api.listen(0, '127.0.0.1');
await once(api, 'listening');
const url = 'http://127.0.0.1:' + api.address().port;
try {
  const send = body => fetch(url, {method:'PATCH', headers:{'Content-Type':'application/json'}, body});
  assert.equal((await send('{')).status, 400);
  assert.equal((await send('{}')).status, 422);
  assert.deepEqual(await (await send('{"title":" SQL "}')).json(), {title:'SQL', pinned:true});
} finally {
  api.close();
}
