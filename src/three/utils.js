// Three.js Utility Functions

/**
 * Linear interpolation (lerp) for smooth transitions
 * @param {number} start - Starting value
 * @param {number} end - Target value
 * @param {number} factor - Interpolation factor (0 to 1)
 * @returns {number} - Interpolated value
 */
export function lerp(start, end, factor) {
  return start + (end - start) * factor
}

/**
 * Normalize a value from one range to another
 * @param {number} value - Input value
 * @param {number} min1 - Input range minimum
 * @param {number} max1 - Input range maximum
 * @param {number} min2 - Output range minimum
 * @param {number} max2 - Output range maximum
 * @returns {number} - Normalized value
 */
export function normalize(value, min1, max1, min2, max2) {
  return ((value - min1) / (max1 - min1)) * (max2 - min2) + min2
}

/**
 * Clamp a value between min and max
 * @param {number} value - Input value
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Clamped value
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Simple noise function (Perlin-like)
 * Based on improved noise by Ken Perlin
 */
class SimplexNoise {
  constructor() {
    this.grad3 = [
      [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
      [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1],
      [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]
    ]

    this.p = []
    for (let i = 0; i < 256; i++) {
      this.p[i] = Math.floor(Math.random() * 256)
    }

    // Double permutation to avoid overflow
    this.perm = []
    for (let i = 0; i < 512; i++) {
      this.perm[i] = this.p[i & 255]
    }
  }

  dot(g, x, y, z) {
    return g[0] * x + g[1] * y + g[2] * z
  }

  noise(x, y, z) {
    // Simple 3D noise implementation
    const X = Math.floor(x) & 255
    const Y = Math.floor(y) & 255
    const Z = Math.floor(z) & 255

    x -= Math.floor(x)
    y -= Math.floor(y)
    z -= Math.floor(z)

    const u = this.fade(x)
    const v = this.fade(y)
    const w = this.fade(z)

    const A = this.perm[X] + Y
    const AA = this.perm[A] + Z
    const AB = this.perm[A + 1] + Z
    const B = this.perm[X + 1] + Y
    const BA = this.perm[B] + Z
    const BB = this.perm[B + 1] + Z

    return this.scale(
      this.lerp3d(w,
        this.lerp3d(v,
          this.lerp3d(u, this.grad(this.perm[AA], x, y, z),
            this.grad(this.perm[BA], x - 1, y, z)),
          this.lerp3d(u, this.grad(this.perm[AB], x, y - 1, z),
            this.grad(this.perm[BB], x - 1, y - 1, z))),
        this.lerp3d(v,
          this.lerp3d(u, this.grad(this.perm[AA + 1], x, y, z - 1),
            this.grad(this.perm[BA + 1], x - 1, y, z - 1)),
          this.lerp3d(u, this.grad(this.perm[AB + 1], x, y - 1, z - 1),
            this.grad(this.perm[BB + 1], x - 1, y - 1, z - 1))))
    )
  }

  fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10)
  }

  lerp3d(t, a, b) {
    return a + t * (b - a)
  }

  grad(hash, x, y, z) {
    const h = hash & 15
    const u = h < 8 ? x : y
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v)
  }

  scale(n) {
    return (1 + n) / 2
  }
}

// Create singleton instance
export const noise = new SimplexNoise()

/**
 * Detect if device is mobile
 * @returns {boolean} - True if mobile device
 */
export function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
         window.innerWidth < 768
}

/**
 * Detect if device supports touch
 * @returns {boolean} - True if touch is supported
 */
export function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

/**
 * Get device pixel ratio (for high-DPI displays)
 * @returns {number} - Device pixel ratio (clamped to 2 for performance)
 */
export function getPixelRatio() {
  return Math.min(window.devicePixelRatio || 1, 2)
}

/**
 * Throttle function to limit execution rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Minimum time between executions (ms)
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit) {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Debounce function to delay execution
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay time (ms)
 * @returns {Function} - Debounced function
 */
export function debounce(func, delay) {
  let timeoutId
  return function(...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(this, args), delay)
  }
}
