# 🎮 2048 Shooter Endless Ultra

A production-grade, highly optimized, endless 2048 Shooter / Number Match arcade browser game built entirely from scratch with **HTML5 Canvas**, **Modern CSS3**, and **Vanilla ES2024 JavaScript Modules**.

Zero external frameworks. Zero libraries. 100% native performance.

---

## 🌟 Key Features

- 🚀 **Endless Gameplay Engine**: Shoot numbered blocks upward into columns, merge equal numbers (2+2=4, 4+4=8... up to 65536+ with no upper bound).
- 🎨 **9 Vibrant Visual Themes**: Classic, Cyberpunk, Space, Neon Night, Minimal Dark, Candy Sweet, Retro Arcade, Ocean Deep, Forest Mist.
- ⚡ **Web Audio API Procedural Sound Engine**: High-fidelity sound effects (shoot, merge, combo, explosion, game over) and ambient music generated dynamically with zero external MP3 dependencies.
- 💥 **Particle & Physics Engine**: Custom object-pooled particle system for explosions, confetti, sparkles, and screen shake effects.
- 💣 **Powerups Suite**: Bomb (3x3 area blast), Hammer (smash block), Undo (restore state), Shuffle (randomize board), Freeze (time slowdown).
- 🏆 **Achievement & Daily Reward System**: Unlock 8+ trophies with coin rewards, and daily streak rewards system.
- 📊 **Comprehensive Game Stats**: Track total games, high scores, total merges, longest combo, playtime, and powerups used.
- 📱 **Full PWA & Offline Support**: Installable progressive web app with Service Worker offline asset caching.
- ♿ **Accessibility & Responsive Design**: High contrast support, reduced motion preferences, keyboard navigation, touch & gamepad input support.

---

## 🛠️ Tech Stack

- **Markup**: HTML5 Semantic Elements
- **Styling**: CSS3 Custom Properties (Variables), Glassmorphism, Flexbox, CSS Grid
- **Logic**: Vanilla ES2024 JavaScript Modules
- **Graphics**: High-DPI HTML5 Canvas 2D API
- **Audio**: Native Web Audio API (`AudioContext`, Oscillators, Noise Nodes)
- **Storage**: LocalStorage Persistence API

---

## 📦 Project Structure

```
2048-Shooter/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── ARCHITECTURE.md
├── DEVELOPER_GUIDE.md
├── GAME_RULES.md
├── assets/
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
├── css/
│   └── style.css
└── js/
    ├── main.js
    ├── audio/
    │   └── AudioManager.js
    ├── animations/
    │   └── AnimationEngine.js
    ├── engine/
    │   ├── CanvasRenderer.js
    │   ├── GameEngine.js
    │   ├── InputManager.js
    │   └── ObjectPool.js
    ├── entities/
    │   ├── Block.js
    │   ├── Board.js
    │   └── Shooter.js
    ├── particles/
    │   └── ParticleSystem.js
    ├── storage/
    │   └── SaveManager.js
    ├── systems/
    │   ├── AchievementSystem.js
    │   ├── MergeSystem.js
    │   ├── PhysicsSystem.js
    │   ├── PowerupSystem.js
    │   └── RewardSystem.js
    ├── ui/
    │   └── UIManager.js
    └── utilities/
        ├── I18n.js
        ├── MathUtils.js
        └── ThemeManager.js
```

---

## 🚀 Running Locally

No build tools or node servers are required!

1. Clone or open the project folder:
   ```bash
   cd 2048-Shooter
   ```
2. Serve using any standard HTTP server (ES Modules require HTTP/HTTPS context):
   ```bash
   npx serve .
   # OR
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

---

## 👨‍💻 Developer

**Adarsh Kumar Maurya**  
*Developer*

Developed with ❤️ by Adarsh Kumar Maurya for a smooth and enjoyable gaming experience.

---

## 📄 License

MIT License. Developed with ❤️ by Adarsh Kumar Maurya.
