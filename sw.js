const CACHE="umrah-v23";
const FILES=["./", "index.html", "manifest.json", "manifest.json?v=9", "icon-192.png?v=9", "icon-512.png?v=9", "icon-maskable.png?v=9", "apple-touch-icon.png?v=9", "docs/041c247eb718bb7b.json", "docs/1ec2f35b087bbbca.json", "docs/3bb9bc31e264f3f5.json", "docs/5cf4fa16f8627e64.json", "docs/72c5b833d038e041.json", "docs/828b1dc9e173b758.json", "docs/e3c2688a186170d9.json", "docs/f547cf7dac74d799.json", "docs/meta.json", "quran-data.json", "quran-en.json", "quran-tr.json", "fonts/indopak.woff2", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const same=new URL(e.request.url).origin===self.location.origin;
  e.respondWith(fetch(same?new Request(e.request,{cache:"no-cache"}):e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):undefined))));
});
