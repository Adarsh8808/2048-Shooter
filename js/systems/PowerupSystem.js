export class PowerupSystem {
  constructor(board, particleSystem, animationEngine, audioManager, saveManager) {
    this.board = board;
    this.particleSystem = particleSystem;
    this.animationEngine = animationEngine;
    this.audioManager = audioManager;
    this.saveManager = saveManager;

    this.activeMode = null; // 'hammer', 'bomb' for tap targeting
    this.historyState = null;
  }

  saveSnapshot() {
    this.historyState = {
      grid: this.board.grid.map(row => row.map(b => b ? { value: b.value, row: b.gridRow, col: b.gridCol } : null))
    };
  }

  usePowerup(type, targetBlock = null) {
    const powerups = this.saveManager.data.powerups;
    if (powerups[type] <= 0) return false;

    let success = false;

    switch (type) {
      case 'bomb':
        if (targetBlock) {
          this.executeBomb(targetBlock);
          success = true;
        } else {
          // If no target provided, destroy bottom row
          this.executeBombRow();
          success = true;
        }
        break;

      case 'hammer':
        if (targetBlock) {
          this.executeHammer(targetBlock);
          success = true;
        } else {
          // Target random highest value block
          if (this.board.blocks.length > 0) {
            const sorted = [...this.board.blocks].sort((a, b) => b.value - a.value);
            this.executeHammer(sorted[0]);
            success = true;
          }
        }
        break;

      case 'undo':
        if (this.historyState) {
          this.executeUndo();
          success = true;
        }
        break;

      case 'shuffle':
        if (this.board.blocks.length > 0) {
          this.executeShuffle();
          success = true;
        }
        break;

      case 'freeze':
        this.executeFreeze();
        success = true;
        break;
    }

    if (success) {
      powerups[type]--;
      this.saveManager.data.stats.powerupsUsed++;
      this.saveManager.save();
    }

    return success;
  }

  executeBomb(targetBlock) {
    const r = targetBlock.gridRow;
    const c = targetBlock.gridCol;

    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < this.board.rows && nc >= 0 && nc < this.board.cols) {
          const b = this.board.grid[nr][nc];
          if (b) {
            this.particleSystem.emitExplosion(b.x, b.y, '#ef4444', 30);
            this.board.removeBlock(b);
          }
        }
      }
    }

    this.audioManager.playExplosion();
    this.animationEngine.triggerScreenShake(0.5, 20);
  }

  executeBombRow() {
    for (let r = this.board.rows - 1; r >= 0; r--) {
      let hasBlocks = false;
      for (let c = 0; c < this.board.cols; c++) {
        const b = this.board.grid[r][c];
        if (b) {
          hasBlocks = true;
          this.particleSystem.emitExplosion(b.x, b.y, '#ef4444', 25);
          this.board.removeBlock(b);
        }
      }
      if (hasBlocks) break;
    }
    this.audioManager.playExplosion();
    this.animationEngine.triggerScreenShake(0.4, 15);
  }

  executeHammer(block) {
    this.particleSystem.emitExplosion(block.x, block.y, '#f59e0b', 35);
    this.board.removeBlock(block);
    this.audioManager.playExplosion();
    this.animationEngine.addFloatingText(block.x, block.y, 'SMASHED!', '#f59e0b', 26);
  }

  executeUndo() {
    if (!this.historyState) return;
    this.board.initGrid();
    for (let r = 0; r < this.board.rows; r++) {
      for (let c = 0; c < this.board.cols; c++) {
        const item = this.historyState.grid[r][c];
        if (item) {
          const pos = this.board.getGridPos(r, c);
          const block = new (this.board.blocks[0]?.constructor || Object)(pos.x, pos.y, this.board.blockRadius, item.value);
          this.board.placeBlock(block, r, c);
        }
      }
    }
    this.audioManager.playClick();
  }

  executeShuffle() {
    const values = this.board.blocks.map(b => b.value);
    values.sort(() => Math.random() - 0.5);

    this.board.blocks.forEach((b, idx) => {
      b.value = values[idx];
      b.popAnimation();
      this.particleSystem.emitExplosion(b.x, b.y, '#8b5cf6', 15);
    });

    this.audioManager.playClick();
    this.animationEngine.addFloatingText(this.board.startX + 100, this.board.startY + 100, 'SHUFFLED!', '#8b5cf6', 30);
  }

  executeFreeze() {
    this.animationEngine.addFloatingText(this.board.startX + 100, this.board.startY + 100, 'TIME FROZEN!', '#06b6d4', 30);
    this.audioManager.playClick();
  }
}
