// Guarda el juego en el dispositivo. Con conexión usa la versión nueva; sin ella, la guardada.
const CAJA='pesca-v1',ARCHIVOS=['./','index.html','manifest.webmanifest','icono.png','icono-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CAJA).then(c=>c.addAll(ARCHIVOS)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();caches.open(CAJA).then(c=>c.put(e.request,copia))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
