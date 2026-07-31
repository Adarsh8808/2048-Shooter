export class MergeSystem {
  constructor(board, particleSystem, animationEngine, audioManager) {
    this.board = board;
    this.particleSystem = particleSystem;
    this.animationEngine = animationEngine;
    this.audioManager = audioManager;
  }

  processMerges(initialBlock, onMergeComplete) {
    let currentCombo = 0;
    let totalScoreEarned = 0;
    let maxTileReached = initialBlock ? initialBlock.value : 0;
    let queue = initialBlock ? [initialBlock] : [...this.board.blocks];

    const evaluateStep = () => {
      let mergedInThisStep = false;
      const nextQueue = [];

      for (let i = 0; i < queue.length; i++) {
        const block = queue[i];
        if (!block || !this.board.blocks.includes(block)) continue;

        const neighbors = this.board.getNeighborBlocks(block.gridRow, block.gridCol);
        const match = neighbors.find((n) => n.value === block.value);

        if (match) {
          mergedInThisStep = true;
          currentCombo++;

          // Double block value
          const newValue = block.value * 2;
          block.value = newValue;
          block.popAnimation();
          if (newValue > maxTileReached) maxTileReached = newValue;

          // Remove matched block from board
          this.board.removeBlock(match);

          // Calculate score with combo multiplier
          const scoreDelta = newValue * currentCombo;
          totalScoreEarned += scoreDelta;

          // Visual & Audio Feedback
          this.particleSystem.emitExplosion(block.x, block.y, '#38bdf8', 25);
          if (currentCombo > 1) {
            this.animationEngine.addFloatingText(block.x, block.y - 30, `${currentCombo}x COMBO!`, '#f43f5e', 28);
            this.audioManager.playCombo(currentCombo);
          } else {
            this.animationEngine.addFloatingText(block.x, block.y, `+${scoreDelta}`, '#fbbf24', 22);
            this.audioManager.playMerge(Math.log2(newValue));
          }

          if (newValue >= 2048) {
            this.particleSystem.emitConfetti(block.x, block.y, 50);
            this.animationEngine.triggerScreenShake(0.4, 15);
          }

          nextQueue.push(block);
        }
      }

      if (mergedInThisStep) {
        // Drop floating blocks if any disconnected
        this.applyGravityDrops();
        queue = nextQueue.length > 0 ? nextQueue : [...this.board.blocks];
        setTimeout(evaluateStep, 150);
      } else {
        if (onMergeComplete) {
          onMergeComplete({
            score: totalScoreEarned,
            combo: currentCombo,
            highestTile: maxTileReached
          });
        }
      }
    };

    evaluateStep();
  }

  applyGravityDrops() {
    // Ensure all blocks settle down into vacant slots below them
    for (let c = 0; c < this.board.cols; c++) {
      let emptyRow = -1;
      for (let r = 0; r < this.board.rows; r++) {
        if (this.board.grid[r][c] === null) {
          if (emptyRow === -1) emptyRow = r;
        } else if (emptyRow !== -1) {
          // Shift block down to empty row
          const block = this.board.grid[r][c];
          this.board.grid[r][c] = null;
          this.board.placeBlock(block, emptyRow, c);
          emptyRow++;
        }
      }
    }
  }
}
