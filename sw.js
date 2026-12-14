const C='hibir-v5',A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
const OFF='./offline.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.concat([OFF]).map(u=>c.add(u)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
function net(r,nav,u){const o=(nav||/\.(html|js|json|webmanifest)$/.test(u.pathname))?{cache:'no-store'}:undefined;
 const p=fetch(r,o).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c));}return x;});
 if(!nav)return p;
 return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),6000))]);}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const nav=r.mode==='navigate';
 e.respondWith(net(r,nav,u).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(nav?caches.match('./index.html').then(i=>i||caches.match('./')).then(i=>i||caches.match(OFF)):caches.match(r)).then(m=>m||new Response('',{status:504,statusText:'offline'})))));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const w of l){if('focus' in w)return w.focus();}return clients.openWindow('./');}));});
