const CACHE_NAME = '2048-shooter-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/main.js',
  './js/utilities/MathUtils.js',
  './js/utilities/ThemeManager.js',
  './js/utilities/I18n.js',
  './js/storage/SaveManager.js',
  './js/audio/AudioManager.js',
  './js/engine/ObjectPool.js',
  './js/engine/InputManager.js',
  './js/particles/ParticleSystem.js',
  './js/animations/AnimationEngine.js',
  './js/entities/Block.js',
  './js/entities/Shooter.js',
  './js/entities/Board.js',
  './js/systems/PhysicsSystem.js',
  './js/systems/MergeSystem.js',
  './js/systems/PowerupSystem.js',
  './js/systems/AchievementSystem.js',
  './js/engine/CanvasRenderer.js',
  './js/ui/UIManager.js',
  './js/engine/GameEngine.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).catch(() => {
        return caches.match('./index.html');
      });
    })
  );
});
