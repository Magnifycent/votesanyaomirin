const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.jpg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml' };
http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const pages = ['/story','/priorities','/results','/connect','/portal-preview'];
  const requestedPath = pathname.startsWith('/images/') ? '/public' + pathname : pages.includes(pathname) ? `/pages${pathname}.html` : (pathname==='/'?'/index.html':pathname);
  let file=path.resolve(root,'.'+requestedPath);
  if(!file.startsWith(root)){res.writeHead(403);return res.end('Forbidden')}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found')}if(file.startsWith(path.join(root,'pages'))&&path.extname(file)==='.html'){data=Buffer.from(data.toString('utf8').replace('</head>','<link rel="stylesheet" href="/redesign.css"></head>'))}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data)});
}).listen(3000,'127.0.0.1',()=>console.log('Campaign preview ready at http://localhost:3000'));
