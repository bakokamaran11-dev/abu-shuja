// Everything is kept on the phone at the first visit. The name changes with the content, so a new version replaces it whole.
const C='abushuja-5d0efcfc',A=['./', 'fonts/Vazirmatn-Black.ttf', 'fonts/Vazirmatn-Bold.ttf', 'fonts/Vazirmatn-Regular.ttf', 'fonts/fonts.css', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'index.html', 'manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('abushuja-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)))});
