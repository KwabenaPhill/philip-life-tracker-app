const CACHE='philip-life-tracker-v79';
const SHELL=['./','./manifest.webmanifest','./icons/icon-192.svg','./icons/icon-512.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./fonts/google-sans-latin-400-normal.woff2','./fonts/google-sans-latin-500-normal.woff2','./fonts/material-symbols-rounded-subset.woff2','./fonts/figtree-latin-wght-normal.woff2','./icons/l-clock.webp','./icons/l-trophy.webp','./icons/l-clap.webp','./icons/l-note.webp','./icons/l-cal.webp'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  event.respondWith(
    fetch(event.request).then(response=>{
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{});
      return response;
    }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./')))
  );
});