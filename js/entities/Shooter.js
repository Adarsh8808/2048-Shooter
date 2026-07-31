import { Block } from './Block.js';

export class Shooter {
  constructor(x, y, blockRadius) {
    this.x = x;
    this.y = y;
    this.blockRadius = blockRadius;
    this.angle = -Math.PI / 2; // Pointing straight up by default
    
    this.currentBlock = null;
    this.nextBlock = null;

    this.shootSpeed = 1600; // Speed of block shot
  }

  setPos(x, y, blockRadius) {
    this.x = x;
    this.y = y;
    this.blockRadius = blockRadius;
    if (this.currentBlock) {
      this.currentBlock.radius = blockRadius;
      this.currentBlock.x = this.x;
      this.currentBlock.y = this.y;
      this.currentBlock.targetX = this.x;
      this.currentBlock.targetY = this.y;
    }
  }

  loadNextBlocks(currentVal, nextVal) {
    this.currentBlock = new Block(this.x, this.y, this.blockRadius, currentVal);
    this.nextBlock = new Block(this.x + this.blockRadius * 2.8, this.y + 10, this.blockRadius * 0.65, nextVal);
  }

  aimAt(targetX, targetY) {
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    // Limit angle to avoid shooting straight sideways or downwards
    let newAngle = Math.atan2(dy, dx);
    const minAngle = -Math.PI + 0.25;
    const maxAngle = -0.25;

    if (newAngle > maxAngle && newAngle < Math.PI / 2) newAngle = maxAngle;
    if (newAngle < minAngle || newAngle >= Math.PI / 2) newAngle = minAngle;

    this.angle = newAngle;
  }

  shoot() {
    if (!this.currentBlock || this.currentBlock.isShooting) return null;

    const block = this.currentBlock;
    block.vx = Math.cos(this.angle) * this.shootSpeed;
    block.vy = Math.sin(this.angle) * this.shootSpeed;
    block.isShooting = true;

    // Shift next block into current position
    this.currentBlock = null;
    return block;
  }

  renderTrajectory(ctx, bounds) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);

    let currX = this.x;
    let currY = this.y;
    let dirX = Math.cos(this.angle);
    let dirY = Math.sin(this.angle);

    ctx.beginPath();
    ctx.moveTo(currX, currY);

    const maxSteps = 3;
    let stepDist = 800;

    for (let i = 0; i < maxSteps; i++) {
      // Calculate intersection with left / right bounds
      let nextX = currX + dirX * stepDist;
      let nextY = currY + dirY * stepDist;

      if (nextX - this.blockRadius < bounds.left) {
        const hitT = (bounds.left + this.blockRadius - currX) / dirX;
        nextX = bounds.left + this.blockRadius;
        nextY = currY + dirY * hitT;
        ctx.lineTo(nextX, nextY);
        dirX = -dirX; // Bounce off left wall
      } else if (nextX + this.blockRadius > bounds.right) {
        const hitT = (bounds.right - this.blockRadius - currX) / dirX;
        nextX = bounds.right - this.blockRadius;
        nextY = currY + dirY * hitT;
        ctx.lineTo(nextX, nextY);
        dirX = -dirX; // Bounce off right wall
      } else {
        ctx.lineTo(nextX, nextY);
        break;
      }
      currX = nextX;
      currY = nextY;
    }

    ctx.stroke();
    ctx.restore();
  }

  render(ctx, themeManager, bounds) {
    // Draw trajectory prediction
    this.renderTrajectory(ctx, bounds);

    // Draw Cannon Pointer / Base
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);

    const theme = themeManager.getCurrentTheme();
    ctx.fillStyle = theme.shooterColor;
    ctx.shadowColor = theme.shooterColor;
    ctx.shadowBlur = 15;

    // Cannon Arrowhead
    ctx.beginPath();
    ctx.moveTo(0, -this.blockRadius - 18);
    ctx.lineTo(-14, -this.blockRadius + 10);
    ctx.lineTo(14, -this.blockRadius + 10);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // Render Loaded Block
    if (this.currentBlock) {
      this.currentBlock.render(ctx, themeManager);
    }

    // Render Next Queue Preview
    if (this.nextBlock) {
      this.nextBlock.render(ctx, themeManager);

      // Label "NEXT"
      ctx.save();
      ctx.font = '700 10px Inter, sans-serif';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.textAlign = 'center';
      ctx.fillText('NEXT', this.nextBlock.x, this.nextBlock.y - this.blockRadius * 0.8);
      ctx.restore();
    }
  }
}
