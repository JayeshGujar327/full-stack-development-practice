// Inspect metadata without downloading content
// HEAD returns the same byte count as GET but omits the response body.
const http = require('node:http')
const assert = require('node:assert/strict')
const server = http.createServer((req,res) => {
  const body = 'Java ✓'
  res.setHeader('Content-Length',Buffer.byteLength(body))
  res.end(req.method === 'HEAD' ? undefined : body)
})
server.listen(0,'127.0.0.1',async () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/lesson'
  try {
    const head = await fetch(url,{method:'HEAD'})
    const get = await fetch(url)
    assert.equal(await head.text(),'')
    assert.equal(Number(head.headers.get('content-length')),(await get.arrayBuffer()).byteLength)
    console.log('Passed')
  } finally {
    server.close()
  }
})
