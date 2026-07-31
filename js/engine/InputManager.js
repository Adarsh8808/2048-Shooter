/**
 * InputManager - Unified input handler for Mouse, Touch, Keyboard, Pointer, and Gamepad events.
 */
export class InputManager {
  constructor(canvas) {
    this.canvas = canvas;
    
    this.aimX = 0;
    this.aimY = 0;
    this.isPointerDown = false;
    this.shootTriggered = false;

    this.keys = {};
    this.gamepad = null;

    this.callbacks = {
      onShoot: null,
      onPowerup: null
    };

    this.setupListeners();
  }

  setupListeners() {
    // --- Mouse & Pointer Events ---
    this.canvas.addEventListener('pointerdown', (e) => this.handlePointerDown(e));
    this.canvas.addEventListener('pointermove', (e) => this.handlePointerMove(e));
    this.canvas.addEventListener('pointerup', (e) => this.handlePointerUp(e));
    this.canvas.addEventListener('pointercancel', (e) => this.handlePointerUp(e));

    // --- Keyboard Events ---
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e));

    // --- Gamepad Events ---
    window.addEventListener('gamepadconnected', (e) => {
      this.gamepad = e.gamepad;
    });
    window.addEventListener('gamepaddisconnected', () => {
      this.gamepad = null;
    });
  }

  updateCanvasRect() {
    return this.canvas.getBoundingClientRect();
  }

  handlePointerDown(e) {
    if (e.cancelable) e.preventDefault();
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch (err) {}

    const rect = this.updateCanvasRect();
    this.aimX = e.clientX - rect.left;
    this.aimY = e.clientY - rect.top;
    this.isPointerDown = true;
  }

  handlePointerMove(e) {
    if (!this.isPointerDown) return;
    if (e.cancelable) e.preventDefault();

    const rect = this.updateCanvasRect();
    this.aimX = e.clientX - rect.left;
    this.aimY = e.clientY - rect.top;
  }

  handlePointerUp(e) {
    if (this.isPointerDown) {
      if (e.cancelable) e.preventDefault();
      try {
        this.canvas.releasePointerCapture(e.pointerId);
      } catch (err) {}

      const rect = this.updateCanvasRect();
      this.aimX = e.clientX - rect.left;
      this.aimY = e.clientY - rect.top;
      this.isPointerDown = false;
      
      if (this.callbacks.onShoot) {
        this.callbacks.onShoot(this.aimX, this.aimY);
      }
    }
  }

  handleKeyDown(e) {
    this.keys[e.code] = true;

    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (this.callbacks.onShoot) {
        this.callbacks.onShoot(this.aimX, this.aimY);
      }
    }

    // Hotkeys 1-5 for Powerups
    if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].includes(e.code)) {
      const index = parseInt(e.code.replace('Digit', '')) - 1;
      const powerupTypes = ['bomb', 'hammer', 'undo', 'shuffle', 'freeze'];
      if (this.callbacks.onPowerup && powerupTypes[index]) {
        this.callbacks.onPowerup(powerupTypes[index]);
      }
    }
  }

  handleKeyUp(e) {
    this.keys[e.code] = false;
  }

  updateGamepad() {
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
    if (!gamepads[0]) return;
    const gp = gamepads[0];

    // Left stick aiming
    const axisX = gp.axes[0];
    const axisY = gp.axes[1];

    if (Math.hypot(axisX, axisY) > 0.2) {
      const rect = this.updateCanvasRect();
      this.aimX = rect.width / 2 + axisX * (rect.width / 2);
      this.aimY = rect.height / 2 + axisY * (rect.height / 2);
    }

    // Button A / R1 to shoot
    if (gp.buttons[0].pressed || gp.buttons[5].pressed) {
      if (!this.shootTriggered) {
        this.shootTriggered = true;
        if (this.callbacks.onShoot) {
          this.callbacks.onShoot(this.aimX, this.aimY);
        }
      }
    } else {
      this.shootTriggered = false;
    }
  }
}
