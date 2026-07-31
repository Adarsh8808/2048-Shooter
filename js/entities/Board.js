import { Block } from './Block.js';

export class Board {
  constructor(cols = 5, rows = 8) {
    this.cols = cols;
    this.rows = rows;

    this.grid = []; // 2D array [row][col] -> Block or null
    this.blocks = []; // Flattened active blocks list

    this.cellWidth = 0;
    this.cellHeight = 0;
    this.startX = 0;
    this.startY = 0;
    this.blockRadius = 0;

    this.initGrid();
  }

  initGrid() {
    this.grid = [];
    for (let r = 0; r < this.rows; r++) {
      this.grid[r] = new Array(this.cols).fill(null);
    }
    this.blocks = [];
  }

  resize(x, y, width, height) {
    this.startX = x;
    this.startY = y;
    this.cellWidth = width / this.cols;
    this.cellHeight = height / this.rows;
    this.blockRadius = Math.min(this.cellWidth, this.cellHeight) * 0.44;

    // Recalculate target positions for grid blocks
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const block = this.grid[r][c];
        if (block) {
          block.radius = this.blockRadius;
          const pos = this.getGridPos(r, c);
          block.targetX = pos.x;
          block.targetY = pos.y;
          if (!block.isShooting) {
            block.x = pos.x;
            block.y = pos.y;
          }
        }
      }
    }
  }

  getGridPos(row, col) {
    return {
      x: this.startX + col * this.cellWidth + this.cellWidth / 2,
      y: this.startY + row * this.cellHeight + this.cellHeight / 2
    };
  }

  isOccupied(row, col) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return true;
    return this.grid[row][col] !== null;
  }

  placeBlock(block, row, col) {
    if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
      block.gridRow = row;
      block.gridCol = col;
      const pos = this.getGridPos(row, col);
      block.targetX = pos.x;
      block.targetY = pos.y;
      block.isShooting = false;
      this.grid[row][col] = block;
      if (!this.blocks.includes(block)) {
        this.blocks.push(block);
      }
      return true;
    }
    return false;
  }

  removeBlock(block) {
    if (block.gridRow >= 0 && block.gridRow < this.rows && block.gridCol >= 0 && block.gridCol < this.cols) {
      this.grid[block.gridRow][block.gridCol] = null;
    }
    const idx = this.blocks.indexOf(block);
    if (idx !== -1) {
      this.blocks.splice(idx, 1);
    }
  }

  getNeighborBlocks(row, col) {
    const neighbors = [];
    const dirs = [
      [-1, 0], [1, 0], [0, -1], [0, 1]
    ];
    dirs.forEach(([dr, dc]) => {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
        if (this.grid[nr][nc]) {
          neighbors.push(this.grid[nr][nc]);
        }
      }
    });
    return neighbors;
  }

  isBlockedAtBottom() {
    // Check if blocks have reached the bottom warning row
    for (let c = 0; c < this.cols; c++) {
      if (this.grid[this.rows - 1][c] !== null) {
        return true;
      }
    }
    return false;
  }

  populateInitialRows(numRows = 2) {
    this.initGrid();
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < this.cols; c++) {
        // Start from minimum numbers: 80% 2, 20% 4
        const val = Math.random() < 0.8 ? 2 : 4;
        const pos = this.getGridPos(r, c);
        const block = new Block(pos.x, pos.y, this.blockRadius, val);
        this.placeBlock(block, r, c);
      }
    }
  }

  renderGridOutline(ctx, themeManager) {
    const theme = themeManager.getCurrentTheme();
    ctx.save();
    ctx.fillStyle = theme.gridBg;
    ctx.strokeStyle = theme.gridBorder;
    ctx.lineWidth = 2;

    // Draw main grid container
    ctx.fillRect(this.startX, this.startY, this.cols * this.cellWidth, this.rows * this.cellHeight);
    ctx.strokeRect(this.startX, this.startY, this.cols * this.cellWidth, this.rows * this.cellHeight);

    // Draw Column Dotted Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    for (let c = 1; c < this.cols; c++) {
      ctx.beginPath();
      ctx.moveTo(this.startX + c * this.cellWidth, this.startY);
      ctx.lineTo(this.startX + c * this.cellWidth, this.startY + this.rows * this.cellHeight);
      ctx.stroke();
    }

    // Danger Warning Line at Bottom Row
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(this.startX, this.startY + (this.rows - 1) * this.cellHeight);
    ctx.lineTo(this.startX + this.cols * this.cellWidth, this.startY + (this.rows - 1) * this.cellHeight);
    ctx.stroke();

    ctx.restore();
  }

  render(ctx, themeManager) {
    this.renderGridOutline(ctx, themeManager);
    for (let i = 0; i < this.blocks.length; i++) {
      this.blocks[i].render(ctx, themeManager);
    }
  }
}
