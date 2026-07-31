/**
 * MathUtils - Reusable mathematical, physics, formatting, and easing utilities.
 */
export class MathUtils {
  /**
   * Clamp a value between min and max.
   */
  static clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  /**
   * Linear interpolation.
   */
  static lerp(start, end, amt) {
    return (1 - amt) * start + amt * end;
  }

  /**
   * Calculate distance between two points.
   */
  static distance(x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.hypot(dx, dy);
  }

  /**
   * Format numbers into compact readable strings (e.g. 2048 -> 2K, 65536 -> 65.5K, 1048576 -> 1M)
   */
  static formatNumber(num) {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 10000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toLocaleString();
  }

  /**
   * Check circle-to-circle collision.
   */
  static circleCollision(x1, y1, r1, x2, y2, r2) {
    const dist = MathUtils.distance(x1, y1, x2, y2);
    return dist < (r1 + r2);
  }

  /**
   * Check point inside rectangle.
   */
  static pointInRect(px, py, rx, ry, rw, rh) {
    return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
  }

  /**
   * Check rectangle-to-rectangle collision.
   */
  static rectCollision(r1x, r1y, r1w, r1h, r2x, r2y, r2w, r2h) {
    return (
      r1x < r2x + r2w &&
      r1x + r1w > r2x &&
      r1y < r2y + r2h &&
      r1y + r1h > r2y
    );
  }

  /**
   * Easing functions for smooth animations.
   */
  static easeOutQuad(t) {
    return t * (2 - t);
  }

  static easeInQuad(t) {
    return t * t;
  }

  static easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  }

  static easeOutBounce(t) {
    const n1 = 7.5625;
    const d1 = 2.75;

    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  }

  static randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  static randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
