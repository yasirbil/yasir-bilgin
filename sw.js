/* ============================================================
   sw.js — Service worker for yasirbilgin.com
   Caches shell assets so the site loads instantly on repeat
   visits and works offline for previously visited pages.
   ============================================================ */

const CACHE = 'ynb-build-35443894ca5b0bce';
const SHELL = [
  '/',
  '/index.html',
  '/404.html',
  '/nav.js',
  '/assets/fonts.css',
  '/assets/nav-fonts.css',
  '/assets/tokens.css',
  '/assets/section.css',
  '/assets/article.css',
  '/assets/search-index.json',
  '/assets/site-search.js',
];

// Install: pre-cache shell assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL.map(path => new Request(path, {cache: "reload"})))).then(() => self.skipWaiting())
  );
});

// Activate: delete old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ynb-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Fetch: cache-first for shell assets, network-first for HTML pages
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin || e.request.method !== 'GET' || e.request.headers.has('range')) return;

  // Reader updates must reach returning visitors even with a cached nav.js.
  if (url.pathname.startsWith('/favicon/') || /^\/(?:favicon\.ico|apple-touch-icon[^/]*\.png|icon(?:48|96)\.png)$/.test(url.pathname) || url.pathname.startsWith('/assets/body-') || ['/assets/levha/studio.js','/assets/levha/studio.css','/nav.js','/assets/metrics.js','/assets/reader.js','/assets/search-index.json','/assets/site-search.js','/sitemap.xml','/feed.xml'].includes(url.pathname) && e.request.method === 'GET') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(e.request, {cache:'no-cache'});
        if (!res.ok) return (await cache.match(e.request)) || res;
        try { await cache.put(e.request, res.clone()); } catch {}
        return res;
      } catch (error) {
        const saved = await cache.match(e.request);
        if (saved) return saved;
        throw error;
      }
    })());
    return;
  }

  // Network-first for HTML (always fresh content)
  if (e.request.headers.get('accept')?.includes('text/html')) {
    e.respondWith(
      fetch(e.request)
        .then(res => { if(res.ok){const copy=res.clone();caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});} return res; })
        .catch(() => caches.match(e.request).then(r => r || caches.match('/404.html')))
    );
    return;
  }

  // Cache-first for everything else (CSS, JS, JSON, fonts)
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res.ok) {const copy=res.clone();caches.open(CACHE).then(c => c.put(e.request,copy)).catch(()=>{});}
        return res;
      });
    })
  );
});
