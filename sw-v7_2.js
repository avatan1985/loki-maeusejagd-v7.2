// Service Worker v7.2 – HQ assets
const CACHE = 'loki-maeusejagd-v7-2';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
'./bg_kitchen.png','./bg_garden.png','./bg_cellar.png','./bg_attic.png','./bg_street.png',
'./sprites_loki.png','./sprites_merlin.png','./sprites_mice.png','./sprites_meta.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil((async()=>{ const keys=await caches.keys(); await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))); await self.clients.claim(); })()); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
