import { MathUtils } from '../utilities/MathUtils.js';

export class Block {
  constructor(x, y, radius, value = 2) {
    this.x = x;
    this.y = y;
    this.targetX = x;
    this.targetY = y;
    this.radius = radius;
    this.value = value;

    this.vx = 0;
    this.vy = 0;
    this.isShooting = false;
    this.isMerging = false;
    this.scale = 1.0;
    this.targetScale = 1.0;
    this.gridRow = -1;
    this.gridCol = -1;
    this.id = Math.random().toString(36).substr(2, 9);
  }

  popAnimation() {
    this.scale = 1.35;
  }

  update(dt) {
    if (this.isShooting) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    } else {
      // Smooth snap to target position in grid
      this.x = MathUtils.lerp(this.x, this.targetX, dt * 18);
      this.y = MathUtils.lerp(this.y, this.targetY, dt * 18);
    }

    // Scale animation decay
    this.scale = MathUtils.lerp(this.scale, this.targetScale, dt * 12);
  }

  render(ctx, themeManager) {
    const style = themeManager.getBlockStyle(this.value);
    const drawRadius = this.radius * this.scale;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Block Outer Glow
    ctx.shadowColor = style.bg;
    ctx.shadowBlur = this.value >= 128 ? 15 : 5;

    // Block Body (Rounded Hexagon / Circle / Capsule styling)
    ctx.fillStyle = style.bg;
    ctx.beginPath();
    ctx.arc(0, 0, drawRadius, 0, Math.PI * 2);
    ctx.fill();

    // Inner Highlight Ring
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, drawRadius - 3, 0, Math.PI * 2);
    ctx.stroke();

    // Value Text
    const formatted = MathUtils.formatNumber(this.value);
    let fontSize = drawRadius * 0.75;
    if (formatted.length > 3) fontSize = drawRadius * 0.55;
    if (formatted.length > 4) fontSize = drawRadius * 0.45;

    ctx.font = `900 ${fontSize}px Inter, sans-serif`;
    ctx.fillStyle = style.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(formatted, 0, 0);

    ctx.restore();
  }
}
