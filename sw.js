const CACHE="gsp-divine-v15-13";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png","./qrcode.js","logo-gsp.jpg","ecole-guinee-bg.jpg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ASSETS.map(a=>c.add(a)))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// réseau d'abord avec délai maximal de 5 s (connexion lente), puis cache hors ligne
const net=(r,ms)=>new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error("timeout")),ms);fetch(r).then(x=>{clearTimeout(t);ok(x)},e=>{clearTimeout(t);ko(e)})});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||![location.hostname,"www.gstatic.com","cdnjs.cloudflare.com"].includes(u.hostname))return;
 e.respondWith(net(e.request,5000).then(r=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))))});
