const C="nouvura-v10",CORE=["./","./index.html","./styles.css","./app.js","./logo.png","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const put=(r,n)=>{if(n&&n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const code=r.mode==="navigate"||/\.(html|js|css|json)$/.test(u.pathname);
e.respondWith(code?fetch(r).then(n=>put(r,n)).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))):caches.match(r).then(m=>m||fetch(r).then(n=>put(r,n))))});
