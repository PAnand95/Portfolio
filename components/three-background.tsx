"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import * as THREE from "three"

function AnimatedParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  const particleCount = 50 // Reduced particle count from 100 to 50 for better performance on mobile

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01 // Reduced rotation speed for smoother performance
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.015

      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.3 + i) * 0.003
        positions[i * 3] += Math.cos(state.clock.elapsedTime * 0.2 + i * 0.5) * 0.002
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#7c3aed" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function FloatingDiamonds() {
  const diamondsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (diamondsRef.current) {
      diamondsRef.current.rotation.y = state.clock.elapsedTime * 0.05 // Reduced rotation speed for better performance
      diamondsRef.current.children.forEach((diamond, index) => {
        diamond.position.y = Math.sin(state.clock.elapsedTime * 0.4 + index) * 2
        diamond.rotation.x = state.clock.elapsedTime * (0.15 + index * 0.05)
        diamond.rotation.z = state.clock.elapsedTime * (0.1 + index * 0.03)
      })
    }
  })

  return (
    <group ref={diamondsRef}>
      {Array.from({ length: 5 }).map(
        (
          _,
          index, // Restored original count
        ) => (
          <mesh
            key={index}
            position={[Math.cos((index / 5) * Math.PI * 2) * 8, 0, Math.sin((index / 5) * Math.PI * 2) * 8 - 10]}
          >
            <octahedronGeometry args={[1.2]} />
            <meshStandardMaterial
              color={["#7c3aed", "#3b82f6", "#ec4899", "#f59e0b", "#10b981"][index]}
              transparent
              opacity={0.4}
              wireframe
            />
          </mesh>
        ),
      )}
    </group>
  )
}

function FloatingCodeSymbols() {
  const symbolsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (symbolsRef.current) {
      symbolsRef.current.rotation.x = state.clock.elapsedTime * 0.025 // Reduced rotation and movement speeds
      symbolsRef.current.children.forEach((symbol, index) => {
        symbol.position.x = Math.sin(state.clock.elapsedTime * 0.3 + index) * 3
        symbol.position.z = Math.cos(state.clock.elapsedTime * 0.2 + index) * 3
        symbol.rotation.y = state.clock.elapsedTime * (0.2 + index * 0.05)
      })
    }
  })

  return (
    <group ref={symbolsRef}>
      {Array.from({ length: 8 }).map(
        (
          _,
          index, // Restored original count
        ) => (
          <mesh
            key={index}
            position={[(Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 15 - 5]}
          >
            <cylinderGeometry args={[0.1, 0.1, 2]} />
            <meshStandardMaterial
              color={["#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6", "#10b981", "#f97316", "#84cc16", "#06b6d4"][index]}
              transparent
              opacity={0.6}
            />
          </mesh>
        ),
      )}
    </group>
  )
}

function EnergyRings() {
  const ringsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.15 // Reduced scaling animation speed
      ringsRef.current.children.forEach((ring, index) => {
        const scale = 1 + Math.sin(state.clock.elapsedTime + index) * 0.1
        ring.scale.setScalar(scale)
        ring.rotation.x = state.clock.elapsedTime * (0.1 + index * 0.05)
      })
    }
  })

  return (
    <group ref={ringsRef} position={[0, 0, -12]}>
      {Array.from({ length: 3 }).map(
        (
          _,
          index, // Restored original count
        ) => (
          <mesh key={index} position={[0, 0, index * 2]}>
            <ringGeometry args={[2 + index, 2.5 + index, 32]} />
            <meshStandardMaterial
              color={["#7c3aed", "#ec4899", "#3b82f6"][index]}
              transparent
              opacity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
        ),
      )}
    </group>
  )
}

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.2} /> // Reduced number of lights for better performance
        <pointLight position={[10, 10, 10]} intensity={0.3} color="#7c3aed" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#ec4899" />
        <AnimatedParticles />
        <FloatingDiamonds />
        <FloatingCodeSymbols />
        <EnergyRings />
      </Canvas>
    </div>
  )
}
