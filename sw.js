var C="bio-v1";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(x){if(x.ok){var c=x.clone();caches.open(C).then(function(h){h.put(r,c)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("/index.html")})}))});
