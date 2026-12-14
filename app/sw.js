const nameVpk='kalusto-launch-1-'+self.registration.scope;
const urls=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(nameVpk).then(c=>c.addAll(urls))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&urls.includes(e.request.url))e.respondWith(fetch(e.request).catch(()=>caches.open(nameVpk).then(c=>c.match(e.request))))});
