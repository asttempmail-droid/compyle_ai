// Three.js Animation Loop and Interactions

import { getSceneComponents } from './scene.js'
import { updateOrganicShape, getOrganicShape } from './shapes.js'
import { lerp, normalize, clamp, throttle, isMobile, isTouchDevice } from './utils.js'

let animationId = null
let mouse = { x: 0, y: 0 }
let targetRotation = { x: 0, y: 0 }
let currentRotation = { x: 0, y: 0 }
let scrollProgress = 0
let time = 0

/**
 * Initialize animation loop and interactions
 */
export function initAnimations() {
  // Start animation loop
  animate()

  // Setup mouse parallax (only on desktop)
  if (!isTouchDevice()) {
    setupMouseParallax()
  }

  // Setup scroll animations
  setupScrollAnimations()
}

/**
 * Main animation loop
 */
function animate() {
  animationId = requestAnimationFrame(animate)

  time += 0.01

  const { scene, camera, renderer } = getSceneComponents()
  if (!scene || !camera || !renderer) return

  // Update organic shape morphing
  updateOrganicShape(time)

  // Apply mouse parallax to camera (smooth lerp)
  if (!isMobile()) {
    currentRotation.x = lerp(currentRotation.x, targetRotation.x, 0.1)
    currentRotation.y = lerp(currentRotation.y, targetRotation.y, 0.1)

    camera.rotation.x = currentRotation.x * 0.05
    camera.rotation.y = currentRotation.y * 0.05
  }

  // Apply scroll-based transformations
  applyScrollTransformations()

  // Render scene
  renderer.render(scene, camera)
}

/**
 * Setup mouse parallax effect
 */
function setupMouseParallax() {
  const throttledMouseMove = throttle((event) => {
    // Normalize mouse position to -1 to 1
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

    // Set target rotation (max ±15 degrees = ±0.26 radians)
    targetRotation.x = mouse.y * 0.26
    targetRotation.y = mouse.x * 0.26
  }, 16) // Throttle to ~60fps

  window.addEventListener('mousemove', throttledMouseMove)
}

/**
 * Setup scroll animations
 */
function setupScrollAnimations() {
  const handleScroll = throttle(() => {
    const heroHeight = window.innerHeight
    const scrolled = window.scrollY

    // Calculate scroll progress (0 to 1 for first viewport)
    scrollProgress = clamp(scrolled / heroHeight, 0, 1)

    // Hide hero scroll indicator after scrolling
    const scrollIndicator = document.querySelector('.hero-scroll-indicator')
    if (scrollIndicator) {
      if (scrolled > 50) {
        scrollIndicator.classList.add('hidden')
      } else {
        scrollIndicator.classList.remove('hidden')
      }
    }
  }, 16) // Throttle to ~60fps

  window.addEventListener('scroll', handleScroll)
  handleScroll() // Initial call
}

/**
 * Apply scroll-based transformations to organic shape
 */
function applyScrollTransformations() {
  const shape = getOrganicShape()
  if (!shape) return

  // Transform based on scroll progress (0 to 1)
  // Scale: 1.0 to 0.6
  const scale = lerp(1.0, 0.6, scrollProgress)
  shape.scale.set(scale, scale, scale)

  // Rotation: 0 to 180 degrees on Y-axis
  const rotationY = scrollProgress * Math.PI
  shape.rotation.y += rotationY * 0.01

  // Opacity: 1.0 to 0.3
  const opacity = lerp(1.0, 0.3, scrollProgress)
  if (shape.material) {
    shape.material.opacity = opacity
    shape.material.transparent = true
  }

  // Position: slight upward movement
  const posY = lerp(0, 1, scrollProgress)
  shape.position.y = posY
}

/**
 * Stop animation loop
 */
export function stopAnimations() {
  if (animationId) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
}

/**
 * Get current animation state
 * @returns {Object} - Animation state
 */
export function getAnimationState() {
  return {
    time,
    scrollProgress,
    mouse,
    currentRotation
  }
}
