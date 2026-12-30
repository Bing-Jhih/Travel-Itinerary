/* 離線用的 service worker。每次改版，這裡的 VERSION 要和 index.html 的 <meta name="version"> 一起改。
   - 網頁本身：先抓最新的，等 4 秒或沒網路才用存在手機裡的那一份，所以不會卡在舊版。
   - 翻譯引擎和文字辨識：用過就留著。
   - 只處理這個網站自己的檔案。Google 登入、Firestore 個人資料、匯率都是別的網域，完全不經過這裡、也不存。
   - 翻譯模型（translate/models/）由 translate/worker.js 自己下載和保存，這裡不會主動下載。 */
const VERSION="4.0",APP="bkk-app-"+VERSION,ENG="bkk-eng-1";   /* 換了 translate/ 裡的引擎檔案才改 ENG */
const HOME=new URL("./",self.registration.scope).href;
const SHELL=["manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","fonts/round.woff2","art/icons.webp","art/hero.webp","art/hero-dark.webp","art/trim.webp","art/motif.webp"].map(f=>HOME+f);
self.addEventListener("install",e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll([HOME,...SHELL].map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^bkk-(app|eng)-/.test(k)&&k!==APP&&k!==ENG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="version")e.ports[0]?.postMessage(VERSION)});
const page=e=>{const net=fetch(HOME,{cache:"no-cache"}).then(async r=>{if(r.ok){const c=await caches.open(APP);await c.put(HOME,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 const saved=()=>caches.match(HOME,{cacheName:APP}),slow=new Promise(ok=>setTimeout(ok,4000)).then(saved).then(r=>r||net);
 return Promise.race([net.then(r=>r.ok?r:saved().then(s=>s||r)),slow]).catch(()=>saved().then(r=>r||Response.error()))};
const keep=async(req,name)=>{const c=await caches.open(name),hit=await c.match(req,{ignoreVary:true});if(hit)return hit;const r=await fetch(req);if(r.status===200)await c.put(req,r.clone()).catch(()=>{});return r};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!u.href.startsWith(HOME))return;
 const f=u.href.slice(HOME.length).split(/[?#]/)[0];
 if(r.mode==="navigate"){if(f===""||f==="index.html")e.respondWith(page(e));return}
 if(f.startsWith("translate/models/"))return;
 if(f.startsWith("translate/"))e.respondWith(keep(r,ENG));else if(SHELL.includes(HOME+f))e.respondWith(keep(r,APP))});
