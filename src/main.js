// Main Application Entry Point

// Import all CSS files
import './styles/variables.css'
import './styles/main.css'
import './styles/typography.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/skills.css'
import './styles/contact.css'
import './styles/navigation.css'
import './styles/responsive.css'

// Import JavaScript modules
import { initScene } from './three/scene.js'
import { createOrganicShape } from './three/shapes.js'
import { initAnimations } from './three/animations.js'
import { initScrollBehavior } from './js/scroll.js'
import { initNavigation } from './js/navigation.js'
import { initGSAPAnimations } from './js/animations.js'
import { initContactForm } from './js/form.js'

/**
 * Initialize the entire application
 */
function initApp() {
  console.log('🎨 Portfolio initializing...')

  try {
    // 1. Initialize Three.js scene
    console.log('📦 Setting up Three.js scene...')
    const sceneComponents = initScene()

    if (sceneComponents && sceneComponents.scene) {
      // 2. Create organic 3D shape
      console.log('✨ Creating organic 3D shape...')
      createOrganicShape(sceneComponents.scene)

      // 3. Start Three.js animations
      console.log('🎬 Starting animations...')
      initAnimations()
    } else {
      console.warn('⚠️ Three.js scene initialization failed')
    }

    // 4. Initialize scroll behavior and section detection
    console.log('📜 Setting up scroll behavior...')
    initScrollBehavior()

    // 5. Initialize navigation behavior
    console.log('🧭 Setting up navigation...')
    initNavigation()

    // 6. Initialize GSAP scroll animations
    console.log('🎭 Setting up GSAP animations...')
    initGSAPAnimations()

    // 7. Initialize contact form
    console.log('📧 Setting up contact form...')
    initContactForm()

    console.log('✅ Portfolio initialized successfully!')
  } catch (error) {
    console.error('❌ Error initializing portfolio:', error)
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp)
} else {
  // DOM already loaded
  initApp()
}

// Handle page visibility change (pause/resume animations)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('⏸️ Page hidden - animations paused')
  } else {
    console.log('▶️ Page visible - animations resumed')
  }
})

// Optional: Add performance monitoring
if (window.performance && window.performance.timing) {
  window.addEventListener('load', () => {
    const timing = window.performance.timing
    const loadTime = timing.loadEventEnd - timing.navigationStart
    console.log(`⚡ Page loaded in ${loadTime}ms`)
  })
}
