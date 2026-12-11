const CACHE="gsp-divine-v15-3";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","logo-gsp.jpg","ecole-guinee-bg.jpg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// réseau d'abord (mises à jour immédiates), cache en secours hors ligne
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||![location.hostname,"www.gstatic.com","cdnjs.cloudflare.com"].includes(u.hostname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))))});
