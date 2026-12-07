const CACHE='ciudadania-practica-v16-20261207-study-guides';
const APP_SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./locales/vi-packs.js','./locales/vi-ui.js','./locales/uk-packs.preview.js','./locales/uk-ui.js'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ciudadania-practica-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()]));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate'&&(/\/guia-(es|vi|uk)\.html$/.test(new URL(request.url).pathname)||new URL(request.url).pathname.endsWith('/prueba-5.html'))){event.respondWith(fetch(request,{cache:'no-store'}));return;}
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>{
   if(response.ok&&new URL(request.url).pathname.match(/\/(?:index\.html)?$/)){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put('./index.html',copy)));}
   return response;
  }).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(request).then(hit=>hit||fetch(request)));
});
