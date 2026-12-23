// Internet nélkül is működjön: a mentett változat jön azonnal, a szövegek a háttérben frissülnek.
const T='guriga-7', A=['futopad','bicikli','labtolo','combfeszitogep','combhajlitogep','csipotavolito','vadligep','mellnyomo','vallnyomo','lehuzas','evezes','tricepsz','madarkutya','plank'], H=['vadli','combhajlito','farizom','csipooldal','combfeszito','szeleshat','felsohat','mellkasnyitas','gyermekpoz','macska','terdhuzas','hid','labemeles','eloregurulas'];
const F=['./','index.html','app.css','belyegek.js','gyakorlatok.js','gepszoveg.js','kepeslapok.js','ter.js','app.js','manifest.webmanifest','ikon-192.png','ikon-512.png','betuk/archivo-latin-wdth-normal.woff2','betuk/archivo-latin-ext-wdth-normal.woff2','betuk/caveat-latin.woff2','ember/ember.bin',...['bor','ruha','cipo','haj','szem','szemoldok','pilla'].map(x=>`ember/${x}.webp`),...A.concat(H).map(x=>`kepek/${x}.webp`)];
const HANG=['mehet','valts','tartsd','kovsor',...A.flatMap(x=>['g-'+x,'n-'+x]),...H.flatMap(x=>[`h-${x}-1`,`h-${x}-2`])].map(x=>`hang/${x}.mp3`);
const friss=x=>new Request(x,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil(caches.open(T).then(c=>c.addAll(F.map(friss)).then(()=>c.addAll(HANG.map(friss)).catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==T).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(T).then(async c=>{
    const m=await c.match(e.request,{ignoreSearch:true}); if(m&&/\.(mp3|bin|webp|woff2|png)$/.test(u.pathname))return m;
    const n=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;});
    if(m){e.waitUntil(n.catch(()=>{}));return m;}
    return n;
  }));
});
