/* Guarda o jogo para abrir sem internet. Com internet, busca sempre a versão nova. Só mexe nos caches deste jogo: o endereço é dividido com outros. */
const PRE='plantao24h-',CACHE=PRE+'1',PG='plantao-24h.html',CORE=[PG,'manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const jogo=u.pathname.endsWith('/'+PG),chave=jogo?PG:r;
 if(!jogo&&!/\.(png|webmanifest)$/.test(u.pathname))return;
 const rede=fetch(r).then(async x=>{if(x.ok){const c=await caches.open(CACHE);await c.put(chave,x.clone());}return x;});
 e.waitUntil(rede.catch(()=>{}));
 const guardado=()=>caches.open(CACHE).then(c=>c.match(chave));
 // Internet lenta: depois de 6 segundos, abre a cópia guardada, se houver.
 e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>guardado().then(x=>x&&ok(x)),6000);rede.then(x=>{clearTimeout(t);ok(x);},er=>{clearTimeout(t);guardado().then(x=>x?ok(x):no(er));});}));
});
