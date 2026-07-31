/**
 * ObjectPool - Generic object pool implementation to eliminate GC pauses during gameplay.
 */
export class ObjectPool {
  /**
   * @param {Function} factory - Function that returns a new object instance
   * @param {Function} reset - Function that resets an object's properties when recycled
   * @param {number} initialSize - Number of objects to pre-allocate
   */
  constructor(factory, reset, initialSize = 50) {
    this.factory = factory;
    this.reset = reset;
    this.pool = [];
    this.active = [];

    for (let i = 0; i < initialSize; i++) {
      this.pool.push(this.factory());
    }
  }

  get() {
    let obj;
    if (this.pool.length > 0) {
      obj = this.pool.pop();
    } else {
      obj = this.factory();
    }
    this.active.push(obj);
    return obj;
  }

  release(obj) {
    const idx = this.active.indexOf(obj);
    if (idx !== -1) {
      this.active.splice(idx, 1);
      this.reset(obj);
      this.pool.push(obj);
    }
  }

  releaseAll() {
    while (this.active.length > 0) {
      const obj = this.active.pop();
      this.reset(obj);
      this.pool.push(obj);
    }
  }

  getActiveCount() {
    return this.active.length;
  }
}
