// Offline support: keeps a copy of the app so it opens without internet.
const CACHE='hsk-tracker-v10';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // AI and sync requests go straight to the internet
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{
      const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),5000);
      const r=await fetch(e.request,{signal:ctl.signal});clearTimeout(t);
      if(r.ok)c.put(e.request,r.clone());return r;
    }catch(err){
      return (await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?await c.match('./index.html'):Response.error());
    }
  })());
});
