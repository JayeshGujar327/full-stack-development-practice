const http = require('node:http');
const assert = require('node:assert/strict');
const server = http.createServer((req,res) => {
  // An unchanged representation needs no second response body.
  res.setHeader('ETag','"v1"');
  if (req.headers['if-none-match'] === '"v1"') return res.writeHead(304).end();
  res.end('Java');
});
server.listen(0,'127.0.0.1',async () => {
  try {
    const url = 'http://127.0.0.1:' + server.address().port + '/old';
    const first = await fetch(url);
    assert.equal(await first.text(), 'Java');
    const second = await fetch(url,{headers:{'If-None-Match':first.headers.get('etag')}});
    assert.equal(second.status,304);
    assert.equal(await second.text(),'');
    console.log('HTTP checks passed');
  } finally {
    server.close();
  }
});
