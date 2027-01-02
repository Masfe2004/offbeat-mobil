/* Guarda la pàgina al mòbil perquè s'obri a l'instant i sense connexió. mobil.py hi posa la versió i la llista.
   Les dades xifrades no passen per aquí: les porta app.js. */
const CAU='offbeat-6af978ad8701d865',FITXERS=["./", "app.css", "app.js", "archivo.woff2", "icona-180.png", "icona-512.png", "icona.svg", "index.html", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CAU).then(c=>c.addAll(FITXERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(X=>Promise.all(X.filter(x=>x.startsWith("offbeat-")&&x!='offbeat-dades'&&x!=CAU).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.bin'))return;e.respondWith(caches.open(CAU).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
