const CACHE="dutch-cricket-hub-v4";
const FILES=["./","./index.html","./manifest.webmanifest","./icons/app-icon.svg","./data/kncb-latest.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).catch(()=>{})));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.url.includes("/data/")){e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>caches.match(e.request)));return;}
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{if(r.ok)caches.open(CACHE).then(c=>c.put("./index.html",r.clone()));return r;}).catch(()=>caches.match("./index.html")));return;}
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));
});