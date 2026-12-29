'use client'

import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { hideLabel, positionLabel, type LabelRefs } from '@/lib/three-label'
import type { UniverseCategory } from '@/types/skills-universe'

interface CategoryNodeProps {
  category: UniverseCategory
  selected: boolean
  emphasized: boolean
  dimmed: boolean
  showLabel: boolean
  reducedMotion?: boolean
  labelRefs: LabelRefs
  onSelect: () => void
}

export default function CategoryNode({
  category,
  selected,
  emphasized,
  dimmed,
  showLabel,
  reducedMotion = false,
  labelRefs,
  onSelect,
}: CategoryNodeProps) {
  const groupRef = useRef<Group>(null)
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const dragRef = useRef({ x: 0, y: 0, down: false })

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  useFrame(({ camera, size }, delta) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.2
    }

    const labelEl = labelRefs.current[`u-cat-${category.id}`]
    if (showLabel || hovered || selected) {
      positionLabel(labelEl, groupRef.current, camera, size, [0, 0.65, 0], 14)
    } else if (labelEl && labelEl.style.visibility !== 'hidden') {
      labelEl.style.visibility = 'hidden'
    }

    const tipEl = labelRefs.current[`u-cattip-${category.id}`]
    if (hovered && !selected) {
      positionLabel(tipEl, groupRef.current, camera, size, [0, 0, 0], 10)
    } else {
      hideLabel(tipEl)
    }
  })

  const scale = hovered || selected ? 1.18 : emphasized ? 1.08 : 1
  const opacity = dimmed ? 0.22 : 1
  const emissiveIntensity = hovered || selected ? 0.7 : emphasized ? 0.45 : 0.25

  return (
    <group ref={groupRef} position={category.position}>
      <mesh
        ref={meshRef}
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onPointerDown={(e) => {
          e.stopPropagation()
          dragRef.current = { x: e.clientX, y: e.clientY, down: true }
        }}
        onClick={(e) => {
          e.stopPropagation()
          const d = dragRef.current
          const dragged = !d.down || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6
          d.down = false
          if (dragged) return
          onSelect()
        }}
      >
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={category.color}
          emissive={category.color}
          emissiveIntensity={emissiveIntensity}
          metalness={0.4}
          roughness={0.35}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  )
}
