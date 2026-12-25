
const key='caltrack-'+"a3c2dd389b0a0006";
const files=["./apple.png","./foods.json","./icon.png","./index.html","./inter-license.txt","./inter.woff2","./manifest.webmanifest","./manrope-license.txt","./manrope.woff2","./mark.svg","./meal0.webp","./meal1.webp","./meal2.webp","./meal3.webp","./small.png","./assets/index-DCY3ki5R.js","./assets/index-SCDbO4aR.css","./assets/ocr-DccLiDK3.js","./ocr/LICENSE.txt","./ocr/core.js","./ocr/eng.traineddata.gz","./ocr/worker.min.js","./ocr/worker.min.js.LICENSE.txt","./"]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(cache=>cache.addAll(files.map(url=>new Request(new URL(url,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('caltrack-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)))
})
