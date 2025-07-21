"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HeroAnimation() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const animationIdRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })
  const particlesRef = useRef<THREE.Points | null>(null)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera setup - positioned further back for subtle effect
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 8

    // Renderer setup with better performance
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Limit pixel ratio for performance
    rendererRef.current = renderer
    mountRef.current.appendChild(renderer.domElement)

    // Create subtle particle system
    const particleCount = 800 // Reduced for better performance
    const particles = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    // Create particles in a more organized pattern
    for (let i = 0; i < particleCount * 3; i += 3) {
      // Create particles in a spherical distribution
      const radius = 6 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      
      positions[i] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i + 2] = radius * Math.cos(phi)

      // Subtle velocity for gentle movement
      velocities[i] = (Math.random() - 0.5) * 0.005
      velocities[i + 1] = (Math.random() - 0.5) * 0.005
      velocities[i + 2] = (Math.random() - 0.5) * 0.005

      // Soft, elegant color palette
      const colorChoice = Math.random()
      if (colorChoice < 0.4) {
        // Soft blue
        colors[i] = 0.4
        colors[i + 1] = 0.7
        colors[i + 2] = 0.9
      } else if (colorChoice < 0.7) {
        // Soft purple
        colors[i] = 0.6
        colors[i + 1] = 0.4
        colors[i + 2] = 0.8
      } else {
        // Soft white-blue
        colors[i] = 0.8
        colors[i + 1] = 0.85
        colors[i + 2] = 0.95
      }

      // Varying sizes for depth effect
      sizes[i / 3] = Math.random() * 0.02 + 0.005
    }

    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particles.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    particles.setAttribute("size", new THREE.BufferAttribute(sizes, 1))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.015,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    })

    const particleSystem = new THREE.Points(particles, particleMaterial)
    particlesRef.current = particleSystem
    scene.add(particleSystem)

    // Add a few subtle geometric elements
    const shapes: THREE.Mesh[] = []

    // Create only 3-4 subtle geometric shapes
    for (let i = 0; i < 4; i++) {
      const geometry = new THREE.OctahedronGeometry(0.3)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0.4, 0.6, 0.9),
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      })

      const shape = new THREE.Mesh(geometry, material)
      shape.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5
      )

      shapes.push(shape)
      scene.add(shape)
    }

    // Mouse interaction - subtle
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener("mousemove", handleMouseMove)

    // Smooth animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)

      const time = Date.now() * 0.0005 // Slower animation

      // Gentle rotation of particle system
      if (particleSystem) {
        particleSystem.rotation.x += 0.0002
        particleSystem.rotation.y += 0.0003

        // Subtle mouse interaction
        particleSystem.rotation.x += mouseRef.current.y * 0.00005
        particleSystem.rotation.y += mouseRef.current.x * 0.00005

        // Gentle particle movement
        const positions = particleSystem.geometry.attributes.position.array as Float32Array
        for (let i = 0; i < positions.length; i += 3) {
          // Add subtle velocity movement
          positions[i] += velocities[i]
          positions[i + 1] += velocities[i + 1]
          positions[i + 2] += velocities[i + 2]

          // Very subtle wave motion
          positions[i + 1] += Math.sin(time + i * 0.01) * 0.0005
          positions[i] += Math.cos(time + i * 0.01) * 0.0003

          // Soft boundary wrapping
          if (positions[i] > 10) positions[i] = -10
          if (positions[i] < -10) positions[i] = 10
          if (positions[i + 1] > 10) positions[i + 1] = -10
          if (positions[i + 1] < -10) positions[i + 1] = 10
          if (positions[i + 2] > 5) positions[i + 2] = -5
          if (positions[i + 2] < -5) positions[i + 2] = 5
        }
        particleSystem.geometry.attributes.position.needsUpdate = true
      }

      // Animate geometric shapes very subtly
      shapes.forEach((shape, index) => {
        shape.rotation.x += 0.002
        shape.rotation.y += 0.003
        shape.rotation.z += 0.001

        // Very gentle floating motion
        shape.position.y += Math.sin(time + index) * 0.001
        shape.position.x += Math.cos(time + index * 0.5) * 0.0005

        // Subtle mouse interaction
        shape.position.x += mouseRef.current.x * 0.002
        shape.position.y += mouseRef.current.y * 0.002
      })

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
      window.removeEventListener("mousemove", handleMouseMove)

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

      if (particlesRef.current) {
        particlesRef.current.geometry.dispose()
        if (particlesRef.current.material instanceof THREE.Material) {
          particlesRef.current.material.dispose()
        }
      }

      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />
}
