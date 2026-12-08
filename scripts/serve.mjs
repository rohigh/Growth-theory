import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4','.webm':'video/webm','.json':'application/json'};
const server = http.createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  let file = path.resolve(root,'.'+pathname);
  if (file !== path.resolve(root) && !file.startsWith(root)) { res.writeHead(403).end(); return; }
  if (pathname === '/index.html') { res.writeHead(308, {Location:'/'+new URL(req.url,'http://localhost').search}).end(); return; }
  if (pathname === '/') file = path.join(root,'index.html');
  if (pathname === '/privacy') file = path.join(root,'privacy.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile() || pathname === '/404.html') { res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'}).end(fs.readFileSync(path.join(root,'404.html'))); return; }
  const size = fs.statSync(file).size;
  const headers = {'Content-Type':types[path.extname(file)] || 'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
  const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (range) {
    const start = Number(range[1]);
    const end = Math.min(range[2] ? Number(range[2]) : size-1,size-1);
    if (start > end) { res.writeHead(416,{'Content-Range':`bytes */${size}`}).end(); return; }
    res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});
    fs.createReadStream(file,{start,end}).pipe(res);
  } else {
    res.writeHead(200,{...headers,'Content-Length':size});
    if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
  }
});
server.listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173'));
