// Offline helper. Tries the internet first, so new versions you upload show up right away; after 1.5 seconds with no
// answer (weak signal) or with no connection it shows the last saved copy (net.js). Your data is never touched here.
importScripts('net.js');
const CACHE='big-skinny-v1';
// The fonts are saved on install, so even the first offline open has them; a failed save never blocks the update
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./fonts/fredoka-latin.woff2','./fonts/nunito-latin.woff2'])).catch(()=>{}).then(()=>self.skipWaiting())));
// Drop the copies saved by the old cache-first helper (calorie-tracker-v1 to v13), then take over open pages
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith('calorie-tracker-')).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  // Sync traffic (Firebase sign-in and database, on googleapis.com) and food lookups (Open Food Facts) go straight to the
  // network, never the cache: a lookup's answer is saved in My foods instead
  const r=e.request,h=new URL(r.url).hostname;if(r.method!=='GET'||h.endsWith('googleapis.com')||h.endsWith('openfoodfacts.org'))return;
  e.respondWith(netFirst(e,CACHE));
});
