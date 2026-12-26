// Hors ligne pour le prototype d'application seulement. La carte 3D n'est jamais mise en cache ici.
const CACHE='timeless-app-v7';
const CORE=['/app.html','/manifest.webmanifest','/icons/icon-180.png','/icons/icon-192.png','/icons/icon-512.png','/img/prison.jpg','/img/marche.jpg','/img/parc.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!CORE.includes(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));
});
