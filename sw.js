// Everything is kept on the phone at the first visit; later visits refresh it when there is internet.
const C='abushuja-v2',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/fonts.css','fonts/Vazirmatn-Regular.ttf','fonts/Vazirmatn-Bold.ttf','fonts/Vazirmatn-Black.ttf'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('abushuja-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
e.respondWith(caches.match(e.request).then(m=>{if(m){net.catch(()=>{});return m}return net}))});
