// Three.js Organic Shapes

import * as THREE from 'three'
import { noise, isMobile } from './utils.js'

let organicShape = null
let baseGeometry = null

/**
 * Create organic fluid 3D shape
 * @param {THREE.Scene} scene - Three.js scene
 * @returns {THREE.Mesh} - The organic shape mesh
 */
export function createOrganicShape(scene) {
  // Determine detail level based on device
  const detailLevel = isMobile() ? 1 : 3

  // Create base geometry (icosahedron for organic look)
  baseGeometry = new THREE.IcosahedronGeometry(2, detailLevel)

  // Create material with warm gold tones
  const material = new THREE.MeshStandardMaterial({
    color: 0xB8956A, // Warm gold
    metalness: 0.3,
    roughness: 0.4,
    emissive: 0x8B7355, // Subtle warm glow
    emissiveIntensity: 0.2,
    flatShading: false
  })

  // Create mesh
  organicShape = new THREE.Mesh(baseGeometry, material)
  organicShape.position.set(0, 0, 0)

  // Add to scene
  scene.add(organicShape)

  // Apply initial deformation
  deformGeometry(baseGeometry, 0)

  return organicShape
}

/**
 * Deform geometry using noise for organic morphing
 * @param {THREE.BufferGeometry} geometry - Geometry to deform
 * @param {number} time - Time value for animation
 * @param {number} intensity - Deformation intensity (0-1)
 */
export function deformGeometry(geometry, time, intensity = 0.3) {
  const positions = geometry.attributes.position
  const vertex = new THREE.Vector3()

  // Store original positions if not already stored
  if (!geometry.userData.originalPositions) {
    geometry.userData.originalPositions = positions.array.slice()
  }

  const original = geometry.userData.originalPositions

  // Apply noise-based deformation to each vertex
  for (let i = 0; i < positions.count; i++) {
    vertex.fromBufferAttribute(positions, i)

    // Get original position
    const origX = original[i * 3]
    const origY = original[i * 3 + 1]
    const origZ = original[i * 3 + 2]

    // Calculate noise value
    const noiseValue = noise.noise(
      origX * 0.5 + time * 0.2,
      origY * 0.5 + time * 0.2,
      origZ * 0.5 + time * 0.2
    )

    // Apply deformation
    const scale = 1 + noiseValue * intensity
    positions.setXYZ(
      i,
      origX * scale,
      origY * scale,
      origZ * scale
    )
  }

  positions.needsUpdate = true
  geometry.computeVertexNormals()
}

/**
 * Update organic shape (called in animation loop)
 * @param {number} time - Current time
 */
export function updateOrganicShape(time) {
  if (!organicShape || !baseGeometry) return

  // Rotate shape slowly
  organicShape.rotation.x = time * 0.1
  organicShape.rotation.y = time * 0.15

  // Morph shape using noise
  deformGeometry(baseGeometry, time, 0.25)
}

/**
 * Get the organic shape mesh
 * @returns {THREE.Mesh} - The organic shape
 */
export function getOrganicShape() {
  return organicShape
}

/**
 * Dispose of shape resources
 */
export function disposeShape() {
  if (organicShape) {
    if (organicShape.geometry) {
      organicShape.geometry.dispose()
    }
    if (organicShape.material) {
      organicShape.material.dispose()
    }
  }
}
