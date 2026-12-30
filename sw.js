/* newest version when online, last opened version when offline */
const C='factory-v1',HOME=new URL('./',self.location).pathname,PAGES=['/Variance-dashboard/','/OEE-dashboard/'];
const SHELL=[HOME,HOME+'manifest.webmanifest',HOME+'icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('factory-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const p=u.pathname.replace(/index\.html$/,'');if(!SHELL.includes(p)&&!PAGES.includes(p))return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(u.href,{cache:'no-cache'});if(r.ok)e.waitUntil(c.put(p,r.clone()));return r}catch(x){const m=await c.match(p);if(m)return m;throw x}})())});
