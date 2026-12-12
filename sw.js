 const CACHE='alyusr-store-v99'
const CORE=["./", "./index.html", "./books.html", "./stationery.html", "./gifts-toys.html", "./printing.html", "./style.css", "./app.js", "./manifest.json", "./assets/logo.png", "./assets/logo-192.png", "./assets/logo-512.png"];/* الأساسي فقط؛ الصور (البانرات والأغلفة) تُخزَّن تلقائياً عند أول عرض */
/* تخزين مرن: كل ملف على حدة، ولا تفشل العملية كلها لو نقص ملف */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r&&r.ok)return c.put(u,r)}).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* Network First لكل ملفات الموقع (صفحات، كود، صور): أي صورة ترفعها بنفس الاسم تظهر عند الزوار فوراً.
   no-cache = يسأل السيرفر هل تغيّر الملف؟ (رد 304 خفيف لو لم يتغيّر)، والكاش للعمل بدون إنترنت فقط. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))))});
