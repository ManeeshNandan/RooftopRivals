'use strict';
const CACHE='rr-v0.12.1', ROOT=new URL('./',self.location.href), ASSETS=['./','index.html','game.js?v=0.12.1','net.js?v=0.12.1','world.js?v=0.12.1','profile.js?v=0.12.1','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rr-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('index.html',ROOT))));return;}if(!ASSETS.some(a=>new URL(a,ROOT).href===u.href))return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));});
