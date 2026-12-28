/* bewaart de app zodat hij ook zonder internet opent. Bij elke nieuwe versie: V en ?v= in index.html samen verhogen */
const N='9',V='pad-'+N,F=['./','index.html','kaart.js?v='+N,'auto.js?v='+N,'v3d.js?v='+N,'kaart.json','manifest.webmanifest','icon-192.png','b5.woff2','b6.woff2','bc6.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pad-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.glb'))return;
 const vast=/\.(woff2|json)$/.test(u.pathname)||u.search.startsWith('?v='),put=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r},net=()=>fetch(e.request.mode=='navigate'?new Request(u.href,{cache:'no-cache'}):e.request,e.request.mode=='navigate'?undefined:{cache:'no-cache'}).then(put);
 e.respondWith(vast?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode=='navigate'}).then(r=>r||caches.match('index.html'))))});
