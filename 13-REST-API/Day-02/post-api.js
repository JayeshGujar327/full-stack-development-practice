const http = require('node:http');
function send(res,status,data){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));}
const server = http.createServer(async(req,res)=>{
  if(req.method!=='POST'||req.url!=='/echo')return send(res,404,{error:'Not found'});
  try{
    const chunks=[];let size=0;
    for await(const chunk of req){size+=chunk.length;if(size>8192){send(res,413,{error:'Too large'});return;}chunks.push(chunk);}
    const data=JSON.parse(Buffer.concat(chunks).toString());
    if(!data||typeof data.title!=='string'||!data.title.trim())return send(res,400,{error:'Title required'});
    send(res,201,{title:data.title.trim()});
  }catch{if(!res.headersSent)send(res,400,{error:'Invalid JSON'});}
});
server.listen(8082,'127.0.0.1',()=>console.log('http://127.0.0.1:8082'));
