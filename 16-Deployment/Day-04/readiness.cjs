// Keep the process alive while dependencies warm up. Route traffic only once ready.
const assert = require('node:assert/strict');
let ready = false;
const server = require('node:http').createServer((req,res) => {
  if (req.url === '/live') return res.writeHead(200).end();
  if (req.url === '/ready') return res.writeHead(ready ? 200 : 503).end();
  res.writeHead(404).end();
});
server.listen(0,'127.0.0.1', async () => {
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    assert.equal((await fetch(base+'/live')).status,200);
    assert.equal((await fetch(base+'/ready')).status,503);
    ready = true;
    assert.equal((await fetch(base+'/ready')).status,200);
    console.log('Ready after warmup');
  } finally { server.close(); }
});
