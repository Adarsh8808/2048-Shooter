import { MathUtils } from '../utilities/MathUtils.js';

export class FloatingText {
  constructor(x, y, text, color = '#ffffff', fontSize = 24) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.fontSize = fontSize;
    this.alpha = 1;
    this.scale = 1.4;
    this.life = 1.0;
    this.maxLife = 1.0;
    this.vy = -2.5;
  }

  update(dt) {
    this.life -= dt;
    this.y += this.vy;
    this.alpha = MathUtils.clamp(this.life / this.maxLife, 0, 1);
    this.scale = MathUtils.lerp(this.scale, 1.0, dt * 5);
  }

  render(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.font = `900 ${this.fontSize * this.scale}px Inter, sans-serif`;
    ctx.fillStyle = this.color;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = 4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(this.text, this.x, this.y);
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

export class AnimationEngine {
  constructor() {
    this.floatingTexts = [];
    this.shakeDuration = 0;
    this.shakeIntensity = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
  }

  triggerScreenShake(duration = 0.3, intensity = 10) {
    this.shakeDuration = duration;
    this.shakeIntensity = intensity;
  }

  addFloatingText(x, y, text, color = '#ffffff', fontSize = 24) {
    this.floatingTexts.push(new FloatingText(x, y, text, color, fontSize));
  }

  update(dt) {
    // Update Screen Shake
    if (this.shakeDuration > 0) {
      this.shakeDuration -= dt;
      this.shakeOffsetX = (Math.random() * 2 - 1) * this.shakeIntensity;
      this.shakeOffsetY = (Math.random() * 2 - 1) * this.shakeIntensity;
      if (this.shakeDuration <= 0) {
        this.shakeOffsetX = 0;
        this.shakeOffsetY = 0;
      }
    }

    // Update Floating Texts
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.update(dt);
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  render(ctx) {
    for (let i = 0; i < this.floatingTexts.length; i++) {
      this.floatingTexts[i].render(ctx);
    }
  }

  applyCameraTransform(ctx) {
    if (this.shakeOffsetX !== 0 || this.shakeOffsetY !== 0) {
      ctx.translate(this.shakeOffsetX, this.shakeOffsetY);
    }
  }
}
