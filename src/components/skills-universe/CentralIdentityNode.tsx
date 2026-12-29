'use client'

import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { hideLabel, positionLabel, type LabelRefs } from '@/lib/three-label'

interface CentralIdentityNodeProps {
  reducedMotion?: boolean
  dimmed?: boolean
  labelRefs: LabelRefs
}

export default function CentralIdentityNode({
  reducedMotion = false,
  dimmed = false,
  labelRefs,
}: CentralIdentityNodeProps) {
  const groupRef = useRef<Group>(null)
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  useFrame(({ camera, size }, delta) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.12
    }

    const labelEl = labelRefs.current['u-central']
    positionLabel(labelEl, groupRef.current, camera, size, [0, 0, 0], 12)
    if (labelEl) labelEl.style.opacity = dimmed ? '0.4' : '1'

    const tipEl = labelRefs.current['u-central-tip']
    if (hovered) {
      positionLabel(tipEl, groupRef.current, camera, size, [0, 0, 0], 10)
    } else {
      hideLabel(tipEl)
    }
  })

  const opacity = dimmed ? 0.35 : 1

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        scale={hovered ? 1.08 : 1}
      >
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={hovered ? 0.55 : 0.28}
          metalness={0.65}
          roughness={0.25}
          transparent
          opacity={opacity}
        />
      </mesh>

      <mesh scale={1.15}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={dimmed ? 0.08 : hovered ? 0.28 : 0.14}
        />
      </mesh>
    </group>
  )
}
