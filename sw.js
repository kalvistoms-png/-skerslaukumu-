// Šķērslaukumu uzskaite — bezsaistes kešatmiņa. Mainot failus, palielini versiju zemāk.
const C='skerslaukumi-v2';
const FILES=[
"./",
"fonts/fonts.css",
"fonts/ibm-plex-sans-condensed-latin-600-normal.woff2",
"fonts/ibm-plex-sans-condensed-latin-700-normal.woff2",
"fonts/ibm-plex-sans-condensed-latin-ext-600-normal.woff2",
"fonts/ibm-plex-sans-condensed-latin-ext-700-normal.woff2",
"fonts/ibm-plex-sans-latin-400-normal.woff2",
"fonts/ibm-plex-sans-latin-500-normal.woff2",
"fonts/ibm-plex-sans-latin-600-normal.woff2",
"fonts/ibm-plex-sans-latin-700-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-400-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-500-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-600-normal.woff2",
"fonts/ibm-plex-sans-latin-ext-700-normal.woff2",
"fonts/pdf-Bold.ttf",
"fonts/pdf.ttf",
"icon/apple-touch-icon.png",
"icon/favicon-32.png",
"icon/icon-192.png",
"icon/icon-512.png",
"index.html",
"lib/jspdf.plugin.autotable.min.js",
"lib/jspdf.umd.min.js",
"lib/xlsx.mini.min.js",
"manifest.webmanifest"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const net=(r,ms)=>Promise.race([fetch(r),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(net(r,3500).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
