const http=require('node:http');
const courses=['Java','JavaScript','React'];
http.createServer((req,res)=>{const url=new URL(req.url,'http://localhost');const ok=req.method==='GET'&&url.pathname==='/courses';const q=(url.searchParams.get('q')||'').toLowerCase();res.writeHead(ok?200:404,{'Content-Type':'application/json'});res.end(JSON.stringify(ok?courses.filter(s=>s.toLowerCase().includes(q)):{error:'Not found'}));}).listen(8091,'127.0.0.1');
