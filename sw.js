// Bump VERSION whenever you change index.html so phones pick up the update.
const VERSION = 'woodshed-v30';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/w-apple-touch-icon.png', './icons/w-icon-192.png', './icons/w-icon-512.png', './lib/SignalsmithStretch.js'].concat(
  // Ear training guitar samples
  ['A2', 'A3', 'A4', 'As2', 'As3', 'As4', 'B2', 'B3', 'B4', 'C3', 'C4', 'C5', 'Cs3', 'Cs4', 'Cs5', 'D2', 'D3', 'D4', 'D5', 'Ds2', 'Ds3', 'Ds4', 'E2', 'E3', 'E4', 'F2', 'F3', 'F4', 'Fs2', 'Fs3', 'Fs4', 'G2', 'G3', 'G4', 'Gs2', 'Gs3', 'Gs4'].map(n => './samples/' + n + '.mp3'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache after first load so the app works offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // App files: network first (so updates arrive), cache as fallback offline.
  // 'no-cache' asks the server every time; otherwise GitHub Pages' 10-minute browser cache can hand back an old page.
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
        if (!res.ok) return res;
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
  }
});
