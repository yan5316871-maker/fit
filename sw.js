const prefix="training-desk:"+self.registration.scope+":";
const cacheId=prefix+"1517e2240889dfbc";
const shell=["./","./index.html","./app.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./sources.txt"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheId);
  await cache.addAll(shell);
  await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) if(key.startsWith(prefix) && key!==cacheId) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET" || !request.url.startsWith(self.registration.scope)) return;
  const relative=request.url.slice(self.registration.scope.length).split(/[?#]/)[0];
  if(!shell.includes("./"+relative)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheId);
    const key=new URL("./"+relative,self.registration.scope).href;
    const available=await cache.match(key);
    if(available) return available;
    return fetch(request);
  })());
});
