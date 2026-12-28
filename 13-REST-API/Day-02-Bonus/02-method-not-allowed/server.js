const http=require('node:http');
function send(res,status,body,extra={}){res.writeHead(status,{'Content-Type':'application/json',...extra});res.end(JSON.stringify(body));}
http.createServer((req,res)=>{if(new URL(req.url,'http://localhost').pathname!=='/status')return send(res,404,{error:'Not found'});if(req.method!=='GET')return send(res,405,{error:'Method not allowed'},{Allow:'GET'});send(res,200,{status:'UP'});}).listen(8092,'127.0.0.1');
