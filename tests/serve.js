// Serves app/ under /restaurant-list/, the same path shape as GitHub Pages.
import{createServer}from'node:http';import{readFile}from'node:fs/promises';import{extname,join,normalize}from'node:path';
const root=new URL('../app/',import.meta.url).pathname,base='/restaurant-list/',T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png'};
export const handler=async(q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]);if(!p.startsWith(base)||p.includes('..'))return r.writeHead(404).end();
 const f=normalize(p.slice(base.length))==='.'?'index.html':p.slice(base.length);
 try{const b=await readFile(join(root,f));r.writeHead(200,{'content-type':T[extname(f)]||'application/octet-stream'}).end(b)}catch{r.writeHead(404).end()}};
if(process.argv[1]===new URL(import.meta.url).pathname)createServer(handler).listen(4173,()=>console.log('http://localhost:4173'+base));
