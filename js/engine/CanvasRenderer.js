export class CanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = window.devicePixelRatio || 1;

    this.width = 0;
    this.height = 0;
    this.bounds = { left: 0, right: 0, top: 0, bottom: 0 };
  }

  resize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;

    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(this.dpr, this.dpr);

    // Calculate game board playfield area inside window, leaving safe margin for HUD and powerup toolbar
    const maxBoardWidth = Math.min(this.width * 0.92, 540);
    const topMargin = Math.max(65, this.height * 0.08);
    const bottomMargin = Math.max(110, this.height * 0.16);
    const availableHeight = Math.max(300, this.height - topMargin - bottomMargin);
    const boardHeight = Math.min(availableHeight, 680);
    const startX = (this.width - maxBoardWidth) / 2;
    const startY = topMargin + (availableHeight - boardHeight) / 2;

    this.bounds = {
      left: startX,
      right: startX + maxBoardWidth,
      top: startY,
      bottom: startY + boardHeight,
      width: maxBoardWidth,
      height: boardHeight
    };

    return this.bounds;
  }

  clear(themeManager) {
    this.ctx.save();
    const theme = themeManager.getCurrentTheme();

    // Render Gradient Background (Dark Mode or Light Mode)
    const grad = this.ctx.createLinearGradient(0, 0, this.width, this.height);
    if (themeManager.isDarkMode === false) {
      grad.addColorStop(0, '#f8fafc');
      grad.addColorStop(1, '#cbd5e1');
    } else {
      grad.addColorStop(0, theme.bgGradient[0]);
      grad.addColorStop(1, theme.bgGradient[1]);
    }
    this.ctx.fillStyle = grad;
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.restore();
  }
}
