
const key='caltrack-'+"cb7cfd8a46e9b934";
const files=["./apple.png","./foods.json","./icon.png","./index.html","./inter-license.txt","./inter.woff2","./manifest.webmanifest","./manrope-license.txt","./manrope.woff2","./mark.svg","./meal0.webp","./meal1.webp","./meal2.webp","./meal3.webp","./small.png","./assets/index-Bpt-UO7q.css","./assets/index-CUtl4lNI.js","./"]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(cache=>cache.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('caltrack-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)))
})
