import { GameEngine } from './engine/GameEngine.js';

window.addEventListener('DOMContentLoaded', () => {
  // Register Service Worker for PWA Support
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('PWA Service Worker registered successfully:', reg.scope))
      .catch((err) => console.warn('PWA Service Worker registration failed:', err));
  }

  const canvas = document.getElementById('game-canvas');
  if (!canvas) {
    console.error('Fatal: #game-canvas element not found in DOM.');
    return;
  }

  const engine = new GameEngine(canvas);
  engine.init().catch((err) => {
    console.error('Failed to initialize game engine:', err);
  });
});
