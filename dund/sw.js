// DUND: guarda el menú en el dispositivo para que funcione sin internet
const V='dund-v1',FILES=["./","index.html","style.css","app1.js","app2.js","opciones.js?v=3","ajustes.js?v=2","manifest.webmanifest","icon.svg","c/m1_0.txt","c/m1_1.txt","c/m1_2.txt","c/m1_3.txt","c/m2_0.txt","c/m2_1.txt","c/m2_2.txt","c/m3_0.txt","c/m3_1.txt","c/m3_2.txt","c/m4_0.txt","c/m5y.txt"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.match(r).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
  return hit||net}))});
