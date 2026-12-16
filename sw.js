// Lehra player service worker: works offline after the first visit.
const CACHE="lehra-v6";
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "s/fl/A4.mp3", "s/fl/A5.mp3", "s/fl/A6.mp3", "s/fl/C4.mp3", "s/fl/C5.mp3", "s/fl/C6.mp3", "s/fl/C7.mp3", "s/fl/E4.mp3", "s/fl/E5.mp3", "s/fl/E6.mp3", "s/h/A2.mp3", "s/h/A3.mp3", "s/h/A4.mp3", "s/h/As2.mp3", "s/h/As3.mp3", "s/h/As4.mp3", "s/h/B2.mp3", "s/h/B3.mp3", "s/h/B4.mp3", "s/h/C2.mp3", "s/h/C3.mp3", "s/h/C4.mp3", "s/h/C5.mp3", "s/h/Cs2.mp3", "s/h/Cs3.mp3", "s/h/Cs4.mp3", "s/h/Cs5.mp3", "s/h/D2.mp3", "s/h/D3.mp3", "s/h/D4.mp3", "s/h/D5.mp3", "s/h/Ds2.mp3", "s/h/Ds3.mp3", "s/h/Ds4.mp3", "s/h/E2.mp3", "s/h/E3.mp3", "s/h/E4.mp3", "s/h/F2.mp3", "s/h/F3.mp3", "s/h/F4.mp3", "s/h/Fs2.mp3", "s/h/Fs3.mp3", "s/h/G2.mp3", "s/h/G3.mp3", "s/h/G4.mp3", "s/h/Gs2.mp3", "s/h/Gs3.mp3", "s/h/Gs4.mp3", "s/pp/As4.mp3", "s/pp/As5.mp3", "s/pp/C5.mp3", "s/pp/C6.mp3", "s/pp/D5.mp3", "s/pp/D6.mp3", "s/pp/E5.mp3", "s/pp/E6.mp3", "s/pp/Fs5.mp3", "s/pp/Fs6.mp3", "s/pp/Gs5.mp3", "s/ps/As4.mp3", "s/ps/As5.mp3", "s/ps/C5.mp3", "s/ps/C6.mp3", "s/ps/D5.mp3", "s/ps/D6.mp3", "s/ps/E5.mp3", "s/ps/E6.mp3", "s/ps/Fs5.mp3", "s/ps/Fs6.mp3", "s/ps/Gs5.mp3", "s/t/bell.wav", "s/t/ge.wav", "s/t/ka.wav", "s/t/na.wav", "s/t/ti.wav", "s/t/tin.wav", "s/tb/C4.mp3", "s/tb/C5.mp3", "s/v/A3.mp3", "s/v/A4.mp3", "s/v/A5.mp3", "s/v/A6.mp3", "s/v/C4.mp3", "s/v/C5.mp3", "s/v/C6.mp3", "s/v/C7.mp3", "s/v/E4.mp3", "s/v/E5.mp3", "s/v/E6.mp3", "s/v/G3.mp3", "s/v/G4.mp3", "s/v/G5.mp3", "s/v/G6.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html"))){
    // page: network first so updates show, cache when offline
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))));return}
  // sounds, icons, fonts: cache first
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}return res})));
});
