// network first, saved copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return
  e.respondWith(caches.open('atlas-v1').then(c => fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r }).catch(() => c.match(e.request))))
})
