self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Network-only: no market data, tokens, or application responses cached.
self.addEventListener('fetch',()=>{});
