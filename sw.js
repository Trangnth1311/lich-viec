// Đổi số phiên bản mỗi lần cập nhật app
const V='lich-viec-5',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Có bản cũ thì tải lại trang đang mở để người dùng thấy bản mới ngay
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('lich-viec-')&&x!==V);
 await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const nav=e.request.mode==='navigate';
 e.respondWith(caches.match(nav?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
