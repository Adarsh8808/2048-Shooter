import { ObjectPool } from '../engine/ObjectPool.js';
import { MathUtils } from '../utilities/MathUtils.js';

export class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.size = 4;
    this.color = '#ffffff';
    this.alpha = 1;
    this.life = 1;
    this.maxLife = 1;
    this.type = 'spark'; // spark, explosion, confetti, coin, star, dust, glow
    this.rotation = 0;
    this.vRot = 0;
    this.gravity = 0;
    this.drag = 0.98;
    this.text = '';
  }
}

export class ParticleSystem {
  constructor() {
    this.pool = new ObjectPool(
      () => new Particle(),
      (p) => p.reset(),
      200
    );
  }

  emitExplosion(x, y, color = '#ff007f', count = 30) {
    for (let i = 0; i < count; i++) {
      const p = this.pool.get();
      p.x = x;
      p.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = MathUtils.randomRange(2, 9);
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.size = MathUtils.randomRange(3, 8);
      p.color = color;
      p.alpha = 1;
      p.maxLife = MathUtils.randomRange(0.4, 0.9);
      p.life = p.maxLife;
      p.type = 'explosion';
      p.drag = 0.94;
      p.gravity = 0.15;
    }
  }

  emitConfetti(x, y, count = 40) {
    const colors = ['#f43f5e', '#38bdf8', '#a855f7', '#34d399', '#fbbf24', '#ec4899'];
    for (let i = 0; i < count; i++) {
      const p = this.pool.get();
      p.x = x;
      p.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = MathUtils.randomRange(3, 12);
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed - 4; // Pop upwards
      p.size = MathUtils.randomRange(6, 12);
      p.color = colors[Math.floor(Math.random() * colors.length)];
      p.alpha = 1;
      p.maxLife = MathUtils.randomRange(1.2, 2.5);
      p.life = p.maxLife;
      p.type = 'confetti';
      p.rotation = Math.random() * Math.PI * 2;
      p.vRot = MathUtils.randomRange(-0.2, 0.2);
      p.gravity = 0.25;
      p.drag = 0.97;
    }
  }

  emitCoins(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      const p = this.pool.get();
      p.x = x;
      p.y = y;
      const angle = MathUtils.randomRange(-Math.PI * 0.8, -Math.PI * 0.2);
      const speed = MathUtils.randomRange(4, 10);
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.size = 14;
      p.color = '#fbbf24';
      p.alpha = 1;
      p.maxLife = 1.0;
      p.life = 1.0;
      p.type = 'coin';
      p.text = '🪙';
      p.gravity = 0.3;
      p.drag = 0.98;
    }
  }

  update(dt) {
    const active = this.pool.active;
    for (let i = active.length - 1; i >= 0; i--) {
      const p = active[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.pool.release(p);
        continue;
      }

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;

      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha = p.life / p.maxLife;
    }
  }

  render(ctx) {
    const active = this.pool.active;
    for (let i = 0; i < active.length; i++) {
      const p = active[i];
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.type === 'coin') {
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.text, 0, 0);
      } else if (p.type === 'confetti') {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  clear() {
    this.pool.releaseAll();
  }
}
