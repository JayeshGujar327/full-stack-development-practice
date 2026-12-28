const http = require('node:http');
const port = Number(process.env.PORT || 3000);
http.createServer((req,res)=>{res.writeHead(req.url==='/health'?200:404,{'Content-Type':'application/json'});res.end(JSON.stringify(req.url==='/health'?{status:'UP'}:{error:'Not found'}));}).listen(port,'0.0.0.0');
