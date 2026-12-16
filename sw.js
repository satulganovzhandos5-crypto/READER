const C='reader-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-180.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.hostname.includes('mymemory'))return;
  const put=f=>{if(f&&(f.ok||f.type==='opaque')){const k=f.clone();caches.open(C).then(c=>c.put(r,k))}return f};
  if(u.origin===location.origin)e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
