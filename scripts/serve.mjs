import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
const root = resolve('out');
const port = Number(process.env.PORT || 3000);
if (!existsSync(root)) {
  console.error('Run npm run build first.');
  process.exit(1);
}
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.pdf':'application/pdf','.ttf':'font/ttf','.svg':'image/svg+xml'};
createServer((req,res)=>{
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file = resolve(root, '.'+path);
    if (file !== root && !file.startsWith(root+sep)) {res.writeHead(403).end();return;}
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file,'index.html');
    if (!existsSync(file) || !statSync(file).isFile()) { res.statusCode=404;file=resolve(root,'404.html'); }
    res.setHeader('Content-Type',mime[extname(file)] || 'application/octet-stream');
    if(req.method==='HEAD'){res.end();return;}
    createReadStream(file).pipe(res);
  } catch {res.writeHead(400).end();}
}).listen(port,'127.0.0.1',()=>console.log('Portfolio preview: http://localhost:'+port));
