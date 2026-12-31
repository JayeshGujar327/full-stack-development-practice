// Negotiate a lesson response
// This simplified server handles one explicit media type or a wildcard. Unsupported types return 406.
const http = require('node:http')
const assert = require('node:assert/strict')
const server = http.createServer((req,res) => {
  res.setHeader('Vary','Accept')
  const accept = req.headers.accept || '*/*'
  if (accept === 'text/plain') return res.writeHead(200,{'Content-Type':'text/plain'}).end('SQL')
  if (accept === 'application/json' || accept === '*/*')
    return res.writeHead(200,{'Content-Type':'application/json'}).end('{"title":"SQL"}')
  res.writeHead(406).end()
})
server.listen(0,'127.0.0.1',async () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/lesson'
  try {
    const get = accept => fetch(url,{headers:{accept}})
    assert.equal(await (await get('text/plain')).text(),'SQL')
    assert.deepEqual(await (await get('application/json')).json(),{title:'SQL'})
    assert.equal((await get('image/png')).status,406)
    console.log('Passed')
  } finally {
    server.close()
  }
})
