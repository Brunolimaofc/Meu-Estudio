/* Meu Estúdio — service worker.
   Cache do shell versionado: a app abre mesmo sem rede e as atualizações
   chegam por nova versão do cache (o index.html continua network-first,
   então ?v=N sempre busca a versão nova quando há rede). */
const APP_V = 68;
const CACHE = 'meu-estudio-v' + APP_V; /* v57 R34 — nome do cache gerado a partir da versão */
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      // v57 R34 — remove entradas index.html?v= antigas dentro do cache atual:
      // a navegação é network-first e o fallback offline usa ./index.html sem
      // query, então apagar as entradas ?v= é seguro.
      .then(() => caches.open(CACHE))
      .then(c => c.keys().then(reqs => Promise.all(
        reqs.filter(r => r.url.includes('index.html?v=')).map(r => c.delete(r))
      )))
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
    // A página de apresentação (apresentacao.html) não é o app: online ela é
    // buscada na rede como qualquer navegação e, offline, usa a cópia dela
    // mesma em cache (se já visitada) em vez do shell do app.
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const c = r.clone();
          caches.open(CACHE).then(cc => cc.put(e.request, c)).catch(() => {});
          return r;
        })
        .catch(() => u.pathname.endsWith('/apresentacao.html')
          ? caches.match('./apresentacao.html').then(r => r || caches.match('./index.html'))
          : caches.match('./index.html'))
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
