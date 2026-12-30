const http = require('node:http');
const assert = require('node:assert/strict');
const server = http.createServer((req,res) => {
  // A 307 keeps the method and body when moving a submission endpoint.
  if (req.url === '/old') return res.writeHead(307,{Location:'/new'}).end();
  let body = '';
  req.setEncoding('utf8');
  req.on('data', part => body += part);
  req.on('end', () => res.end(req.method + ':' + body));
});
server.listen(0,'127.0.0.1',async () => {
  try {
    const url = 'http://127.0.0.1:' + server.address().port + '/old';
    const reply = await fetch(url,{method:'POST',body:'quiz'});
    assert.equal(reply.redirected,true);
    assert.equal(await reply.text(),'POST:quiz');
    console.log('HTTP checks passed');
  } finally {
    server.close();
  }
});
