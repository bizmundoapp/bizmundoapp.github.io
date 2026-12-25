/* BizMundo: opens without internet. New versions are fetched first whenever there is a connection. */
const C='bizmundo-1fb1a4e4',F=['./','index.html','about.html','manifest.json','icon-192.png','icon-512.png','places.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bizmundo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const k=new AbortController(),t=setTimeout(()=>k.abort(),4000);const n=await fetch(r.url,{signal:k.signal,cache:'no-cache'});clearTimeout(t);if(n.ok)c.put(u.origin+u.pathname,n.clone());return n}catch(x){return(await c.match(u.origin+u.pathname))||(r.mode==='navigate'?await c.match('index.html'):Response.error())}})())});
