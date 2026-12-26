const CACHE_VERSION = 'v1';
const CACHE_NAME = `sleigh-dash-${CACHE_VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './dist/bundle.js',
  './vendor/phaser.min.js',
  './assets/fonts/LilitaOne-Regular.ttf',
  './assets/fonts/VarelaRound-Regular.ttf',
  './assets/audio/bgm_festive.mp3',
  './assets/backgrounds/sky_night.png',
  './assets/backgrounds/hills_far.png',
  './assets/backgrounds/hills_near.png',
  './assets/sprites/sleigh.png',
  './assets/sprites/helper_elf_a.png',
  './assets/sprites/helper_elf_b.png',
  './assets/sprites/gift_red.png',
  './assets/sprites/gift_green.png',
  './assets/sprites/cottage_a.png',
  './assets/sprites/cottage_b.png',
  './assets/sprites/hazard_spire.png',
  './assets/sprites/hazard_balloon.png',
  './assets/sprites/hazard_squall.png',
  './assets/sprites/powerup_shield.png',
  './assets/sprites/powerup_multi.png',
  './assets/icons/favicon-32.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: 'reload' }))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('sleigh-dash-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // App shell navigations: network first so updates show up right away, offline falls back to cache
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match('./index.html')) ||
            (await cache.match('./')) ||
            Response.error()
          );
        }),
    );
    return;
  }

  // Static game assets: cache first with background refresh (stale-while-revalidate)
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: true });
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(network.catch(() => undefined));
        return cached;
      }

      const fresh = await network;
      return fresh || Response.error();
    })(),
  );
});
