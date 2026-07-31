# 🎯 2048 Shooter Game Rules & Mechanics

## 📖 Objective

The goal is to shoot numbered blocks into columns to combine matching numbers, achieve high tile values (2048, 4096, 8192, and beyond!), earn coins, trigger combos, and prevent the board from reaching the bottom danger line.

---

## 🕹️ Controls

- **Desktop (Mouse)**: Move mouse to adjust aim angle. Left-click to shoot.
- **Keyboard**: Press `Up Arrow` or `Space` to shoot. Press `1`-`5` for powerups.
- **Mobile / Touch**: Touch and drag to aim, release to shoot. Tap powerup icons at the bottom.
- **Gamepad**: Left analog stick to aim, `A` / `R1` to shoot.

---

## 🧩 Merging & Combos

- When a shot block touches a block with the exact same number, they merge into a single block with **double the value** (e.g. `2 + 2 = 4`, `4 + 4 = 8`, `1024 + 1024 = 2048`).
- **Chain Reactions**: Merging a block can cause it to match adjacent blocks, triggering multi-tier combos with multiplier bonuses (`2x`, `3x`, `4x` combo score bonuses!).

---

## 💥 Powerups

| Powerup | Icon | Effect |
| :--- | :---: | :--- |
| **Bomb** | 💣 | Destroys a 3x3 radius of blocks surrounding target. |
| **Hammer** | 🔨 | Smashes and removes any single block on the board. |
| **Undo** | ↩️ | Restores the grid to the exact state before your last shot. |
| **Shuffle** | 🔀 | Randomly re-orders all tile values on the grid. |
| **Freeze** | ❄️ | Temporarily freezes board mechanics and provides breathing room. |

---

## 🏆 Scoring & Rewards

- Merging blocks awards score equal to `Tile Value × Active Combo Multiplier`.
- Every 50 points earned grants **1 Gold Coin** 🪙.
- Coins can be used to unlock new themes or claim daily streak rewards!
