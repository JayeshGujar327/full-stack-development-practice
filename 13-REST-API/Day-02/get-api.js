const http = require('node:http');
const books = {'1':{id:1,title:'Java'}};
const server = http.createServer((req,res)=>{
  const match = /^\/books\/(\d+)$/.exec(new URL(req.url,'http://localhost').pathname);
  const book = req.method === 'GET' && match && books[match[1]];
  res.writeHead(book ? 200 : 404, {'Content-Type':'application/json'});
  res.end(JSON.stringify(book || {error:'Not found'}));
});
server.listen(8081,'127.0.0.1',()=>console.log('http://127.0.0.1:8081'));
