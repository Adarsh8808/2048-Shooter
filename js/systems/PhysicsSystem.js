import { MathUtils } from '../utilities/MathUtils.js';

export class PhysicsSystem {
  constructor(board, bounds) {
    this.board = board;
    this.bounds = bounds;
  }

  setBounds(bounds) {
    this.bounds = bounds;
  }

  update(dt, activeBlock, onBlockLanded) {
    if (!activeBlock || !activeBlock.isShooting) return;

    // 1. Wall Bouncing
    if (activeBlock.x - activeBlock.radius <= this.bounds.left) {
      activeBlock.x = this.bounds.left + activeBlock.radius;
      activeBlock.vx = Math.abs(activeBlock.vx); // Bounce Right
    } else if (activeBlock.x + activeBlock.radius >= this.bounds.right) {
      activeBlock.x = this.bounds.right - activeBlock.radius;
      activeBlock.vx = -Math.abs(activeBlock.vx); // Bounce Left
    }

    // 2. Check collision with existing board blocks
    let collisionOccurred = false;
    let collisionTarget = null;

    for (let i = 0; i < this.board.blocks.length; i++) {
      const b = this.board.blocks[i];
      if (b === activeBlock || b.isShooting) continue;

      const dist = MathUtils.distance(activeBlock.x, activeBlock.y, b.x, b.y);
      if (dist < activeBlock.radius + b.radius - 2) {
        collisionOccurred = true;
        collisionTarget = b;
        break;
      }
    }

    // 3. Check Top Wall collision
    if (activeBlock.y - activeBlock.radius <= this.board.startY) {
      collisionOccurred = true;
    }

    if (collisionOccurred) {
      this.snapToGridSlot(activeBlock, collisionTarget, onBlockLanded);
    }
  }

  snapToGridSlot(block, hitBlock, onBlockLanded) {
    block.isShooting = false;
    block.vx = 0;
    block.vy = 0;

    // Determine nearest column
    let col = Math.floor((block.x - this.board.startX) / this.board.cellWidth);
    col = MathUtils.clamp(col, 0, this.board.cols - 1);

    // Determine row (find lowest available row in column)
    let targetRow = 0;
    if (hitBlock && hitBlock.gridCol === col) {
      targetRow = hitBlock.gridRow + 1;
    } else {
      // Find highest occupied row in target column
      for (let r = this.board.rows - 1; r >= 0; r--) {
        if (this.board.grid[r][col] !== null) {
          targetRow = r + 1;
          break;
        }
      }
    }

    targetRow = MathUtils.clamp(targetRow, 0, this.board.rows - 1);

    this.board.placeBlock(block, targetRow, col);
    if (onBlockLanded) {
      onBlockLanded(block, targetRow, col);
    }
  }
}
