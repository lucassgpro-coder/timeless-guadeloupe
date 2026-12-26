const CACHE='timeless-v5';
const CORE=['/app.html','/manifest.webmanifest','/icons/icon-180.png','/icons/icon-192.png','/icons/icon-512.png','/img/prison.jpg','/img/marche.jpg','/img/parc.jpg'];
const HOSTS=['i.vimeocdn.com','media.sketchfab.com','fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com','basemaps.cartocdn.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin===location.origin&&(u.pathname==='/'||u.pathname.endsWith('.html'))){
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return;
 }
 const ok=u.origin===location.origin||HOSTS.some(h=>u.hostname.endsWith(h));
 if(!ok)return;
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})));
});
