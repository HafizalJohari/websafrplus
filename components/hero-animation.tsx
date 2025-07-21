"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HeroAnimation() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const animationIdRef = useRef<number>()

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    rendererRef.current = renderer
    mountRef.current.appendChild(renderer.domElement)

    // Particle system
    const particleCount = 2000
    const particles = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20
      positions[i + 1] = (Math.random() - 0.5) * 20
      positions[i + 2] = (Math.random() - 0.5) * 20

      // Color variations (blues, purples, cyans)
      const colorChoice = Math.random()
      if (colorChoice < 0.33) {
        colors[i] = 0.2 // R
        colors[i + 1] = 0.6 // G
        colors[i + 2] = 1.0 // B (blue)
      } else if (colorChoice < 0.66) {
        colors[i] = 0.6 // R
        colors[i + 1] = 0.2 // G
        colors[i + 2] = 1.0 // B (purple)
      } else {
        colors[i] = 0.0 // R
        colors[i + 1] = 0.8 // G
        colors[i + 2] = 1.0 // B (cyan)
      }
    }

    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particles.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
    })

    const particleSystem = new THREE.Points(particles, particleMaterial)
    scene.add(particleSystem)

    // Geometric shapes
    const shapes: THREE.Mesh[] = []

    // Create floating geometric shapes
    for (let i = 0; i < 8; i++) {
      let geometry: THREE.BufferGeometry
      const shapeType = Math.floor(Math.random() * 3)

      switch (shapeType) {
        case 0:
          geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2)
          break
        case 1:
          geometry = new THREE.OctahedronGeometry(0.15)
          break
        default:
          geometry = new THREE.TetrahedronGeometry(0.15)
      }

      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.6 + Math.random() * 0.2, 0.7, 0.6),
        wireframe: true,
        transparent: true,
        opacity: 0.3,
      })

      const shape = new THREE.Mesh(geometry, material)
      shape.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5)

      shapes.push(shape)
      scene.add(shape)
    }

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)

      // Rotate particle system
      particleSystem.rotation.x += 0.0005
      particleSystem.rotation.y += 0.001

      // Animate geometric shapes
      shapes.forEach((shape, index) => {
        shape.rotation.x += 0.01 + index * 0.001
        shape.rotation.y += 0.01 + index * 0.001
        shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001
      })

      // Animate particles
      const positions = particleSystem.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.001
      }
      particleSystem.geometry.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!camera || !renderer) return

      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)

      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }

      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }

      // Dispose of Three.js objects
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          if (object.material instanceof THREE.Material) {
            object.material.dispose()
          }
        }
      })

      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />
}
