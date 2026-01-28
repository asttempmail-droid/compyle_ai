// Three.js Scene Setup

import * as THREE from 'three'
import { getPixelRatio } from './utils.js'

let scene, camera, renderer, canvas

/**
 * Initialize Three.js scene, camera, and renderer
 */
export function initScene() {
  // Get canvas element
  canvas = document.getElementById('three-canvas')
  if (!canvas) {
    console.error('Three.js canvas not found')
    return null
  }

  // Create scene
  scene = new THREE.Scene()
  scene.background = null // Transparent background

  // Create camera
  const aspect = window.innerWidth / window.innerHeight
  camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000)
  camera.position.z = 5

  // Create renderer
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(getPixelRatio())

  // Add lights
  setupLights()

  // Handle window resize
  window.addEventListener('resize', onWindowResize, false)

  return { scene, camera, renderer }
}

/**
 * Setup lighting for the scene
 */
function setupLights() {
  // Ambient light (soft overall illumination)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambientLight)

  // Directional light (main light source)
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(5, 5, 5)
  scene.add(directionalLight)

  // Second directional light (fill light)
  const fillLight = new THREE.DirectionalLight(0xB8956A, 0.4)
  fillLight.position.set(-5, 0, -5)
  scene.add(fillLight)
}

/**
 * Handle window resize
 */
function onWindowResize() {
  if (!camera || !renderer) return

  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()

  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(getPixelRatio())
}

/**
 * Get the scene components
 * @returns {Object} - Scene, camera, and renderer
 */
export function getSceneComponents() {
  return { scene, camera, renderer }
}

/**
 * Cleanup scene resources
 */
export function disposeScene() {
  window.removeEventListener('resize', onWindowResize)

  if (renderer) {
    renderer.dispose()
  }

  if (scene) {
    scene.traverse((object) => {
      if (object.geometry) {
        object.geometry.dispose()
      }
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose())
        } else {
          object.material.dispose()
        }
      }
    })
  }
}
