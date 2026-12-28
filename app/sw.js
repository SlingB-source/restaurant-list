// Offline support. Online, the newest version is always used. Offline, or on a slow connection, the saved copy is.
const CACHE='app-v1',SHELL=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png'],HOME=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// A Wi-Fi sign in page or an error page must never replace the saved app.
async function fresh(){const r=await fetch(HOME,{cache:'no-cache'});if(!r.ok||r.redirected||!(await r.clone().text()).includes('<!-- restaurant-app -->'))throw 0;await(await caches.open(CACHE)).put(HOME,r.clone());return r}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(HOME))return;
 if(e.request.mode==='navigate'){const net=fresh();e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const saved=await caches.match(HOME);if(!saved)return net.catch(()=>fetch(e.request));
   return Promise.race([net.catch(()=>saved),new Promise(r=>setTimeout(()=>r(saved),3000))])})());return}
 if(u.pathname.endsWith('/config.json'))return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
