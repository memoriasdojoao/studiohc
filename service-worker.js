// ============================================================
//  Service Worker do Studio HC
//  Estratégia: busca sempre a versão mais nova na internet e
//  guarda uma cópia de segurança para quando estiver offline.
// ============================================================

const CACHE = 'studio-hc-v5';

// Arquivos básicos guardados já na instalação
const SHELL = [
  './',
  'index.html',
  'helena-cristina.html',
  'planos.html',
  'cirurgia.html',
  'tatuagem.html',
  'config.js',
  'dados-padrao.js',
  'pwa.js',
  'manifest.webmanifest',
  'imagens/logo-studio-hc.png',
  'favicon.svg',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(chaves => Promise.all(chaves.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Planilha do Google (conteúdo do site): sempre da internet, nunca do cache
  if (url.hostname.endsWith('docs.google.com')) return;

  // Outros domínios (fontes, ícones, fotos do imgur): o navegador cuida
  if (url.origin !== self.location.origin) return;

  // Páginas: tenta a internet primeiro, para abrir sempre a versão nova
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(res => {
          const copia = res.clone();
          caches.open(CACHE).then(c => c.put(req, copia));
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then(r => r || caches.match('index.html'))
        )
    );
    return;
  }

  // Arquivos do site: entrega do cache e atualiza em segundo plano
  event.respondWith(
    caches.match(req).then(cacheado => {
      const daRede = fetch(req).then(res => {
        if (res && res.status === 200) {
          const copia = res.clone();
          caches.open(CACHE).then(c => c.put(req, copia));
        }
        return res;
      }).catch(() => cacheado);

      return cacheado || daRede;
    })
  );
});
