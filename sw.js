// V3.2.1: network-only, remove legacy app shell caches. Never cache authenticated data.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(/jiaxu/i.test(k))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.mode==='navigate')event.respondWith(fetch(event.request,{cache:'no-store'}))});
