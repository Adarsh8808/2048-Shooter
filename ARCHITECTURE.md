# 🏗️ System Architecture & Design Documentation

## 1. Overview & Core Philosophy

**2048 Shooter Endless Ultra** is architected around a decoupled, component-based game loop pattern. The project enforces **SOLID principles**, strict encapsulation via ES2024 modules, and zero third-party dependencies.

### Architectural Blueprint

```
+-----------------------------------------------------------------------+
|                              GameEngine                               |
| (Main Orchestrator, State Machine, rAF Loop, Fixed Timestep Engine)   |
+----+-------------+---------------+--------------------+---------------+
     |             |               |                    |
     v             v               v                    v
[InputManager] [CanvasRenderer] [SaveManager]       [UIManager]
     |             |               |                    |
     v             v               v                    v
  Keyboard      Retina DPI      LocalStorage        Glassmorphism
   Mouse        Scale & Bounds     Auto-Save         HUD & Modals
   Touch
  Gamepad
     |
     +--------------------------------------------------+
     |                                                  |
     v                                                  v
[Entities & Subsystems]                          [Visuals & Audio]
 - Board (5x8 Grid)                              - ParticleSystem (Pool)
 - Shooter (Aim & Trajectory)                    - AnimationEngine (Shake)
 - Block (Physics & Render)                      - AudioManager (Web Audio API)
 - PhysicsSystem (Bounce & Snap)                 - ThemeManager (9 Palettes)
 - MergeSystem (Cascading Combos)                - Achievement & Reward Systems
 - PowerupSystem (Bomb, Hammer, Undo...)
```

---

## 2. Fixed Timestep Loop (`GameEngine.js`)

To guarantee smooth physics execution regardless of monitor refresh rates (60Hz, 120Hz, 144Hz, or variable mobile refresh rates), the engine separates logic updates from visual rendering using an accumulator-based fixed timestep:

```javascript
loop(currentTime) {
  const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
  this.lastTime = currentTime;

  if (this.state === GameState.PLAYING) {
    this.accumulator += dt;
    while (this.accumulator >= this.fixedStep) {
      this.updateFixed(this.fixedStep); // 60 FPS fixed logic tick
      this.accumulator -= this.fixedStep;
    }
  }

  this.render(); // Variable rate render tick
  requestAnimationFrame((time) => this.loop(time));
}
```

---

## 3. Garbage-Free Memory Management (`ObjectPool.js`)

To achieve 60 FPS without micro-stutters caused by browser Garbage Collection (GC) pauses:
- Particles (`ParticleSystem.js`) are pre-allocated into a recycled pool (`ObjectPool.js`).
- Blocks and floating score texts are recycled or updated in place.

---

## 4. Web Audio API Procedural Synthesizer (`AudioManager.js`)

Rather than relying on bulky MP3/WAV files that can fail to fetch or lag during quick combos, all sound effects and background ambient music are synthesized on the fly:
- **Shoot**: Frequency swept sine wave oscillator.
- **Merge**: Musical chromatic pitch escalation.
- **Explosion**: Band-pass filtered white noise buffer.
- **BGM**: Multi-channel chord ambient generator.

---

## 5. Persistence Strategy (`SaveManager.js`)

The auto-save system serialized state every 5 seconds to `localStorage`:
```json
{
  "score": 12840,
  "bestScore": 54200,
  "coins": 350,
  "highestTile": 4096,
  "powerups": { "bomb": 2, "hammer": 3, "undo": 1, "shuffle": 3, "freeze": 2 },
  "unlockedThemes": ["classic", "cyberpunk", "space"],
  "stats": { ... }
}
```
