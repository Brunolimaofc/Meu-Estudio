/* Meu Estúdio — service worker.
   Cache do shell versionado: a app abre mesmo sem rede e as atualizações
   chegam por nova versão do cache (o index.html continua network-first,
   então ?v=N sempre busca a versão nova quando há rede). */
const CACHE = 'meu-estudio-v50';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    // Navegação: rede primeiro (respeita ?v=...); sem rede, usa o shell em cache.
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const c = r.clone();
          caches.open(CACHE).then(cc => cc.put(e.request, c)).catch(() => {});
          return r;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Demais GETs do mesmo domínio: cache primeiro, rede atualiza em segundo plano.
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request)
        .then(r => {
          // Verificação de versão (?check=...): não polui o cache.
          if (r && r.ok && !e.request.url.includes('?check=')) {
            const c = r.clone();
            caches.open(CACHE).then(cc => cc.put(e.request, c)).catch(() => {});
          }
          return r;
        })
        .catch(() => null);
      return hit || net;
    })
  );
});
