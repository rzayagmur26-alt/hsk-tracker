// Offline support: the app opens instantly from a saved copy,
// then checks GitHub in the background and offers "Reload now" when a new version arrives.
const CACHE='hsk-tracker-v19';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // AI and sync requests go straight to the internet
  const nav=e.request.mode==='navigate';
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const cached=u.pathname.endsWith('version.json')?undefined:((await c.match(e.request,{ignoreSearch:true}))||(nav?await c.match('./index.html'):undefined));
    const fresh=u.pathname.endsWith('version.json');
    const prev=cached&&nav?cached.clone():null;
    const net=fetch(new Request(u.href,{cache:'no-cache',credentials:'same-origin'})).then(async r=>{
      if(fresh)return r;
      if(r&&r.ok){
        const before=prev?await prev.text():null;
        await c.put(e.request,r.clone());if(nav)await c.put('./index.html',r.clone());
        if(before!==null){const after=await r.clone().text();if(after!==before){const cl=await self.clients.matchAll({type:'window'});cl.forEach(x=>x.postMessage({type:'updated'}))}}
      }
      return r;
    }).catch(()=>null);
    if(cached){e.waitUntil(net);return cached}
    return (await net)||Response.error();
  })());
});
