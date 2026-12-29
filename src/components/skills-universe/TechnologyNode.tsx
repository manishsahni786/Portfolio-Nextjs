'use client'

import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import type { UniverseCategory, UniverseSkill } from '@/types/skills-universe'
import { getSkillWorldPosition } from '@/data/skills-universe'
import { hideLabel, positionLabel, type LabelRefs } from '@/lib/three-label'

interface TechnologyNodeProps {
  skill: UniverseSkill
  category: UniverseCategory
  selected: boolean
  emphasized: boolean
  dimmed: boolean
  labelRefs: LabelRefs
  onSelect: () => void
  onFocus: () => void
}

export default function TechnologyNode({
  skill,
  category,
  selected,
  emphasized,
  dimmed,
  labelRefs,
  onSelect,
  onFocus,
}: TechnologyNodeProps) {
  const groupRef = useRef<Group>(null)
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const dragRef = useRef({ x: 0, y: 0, down: false })

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  const position = getSkillWorldPosition(category, skill)
  const isLearning = skill.level === 'learning'
  const baseScale = isLearning ? 0.13 : 0.16
  const scale = (hovered || selected ? 1.35 : emphasized ? 1.15 : 1) * baseScale
  const opacity = dimmed ? 0.18 : isLearning ? 0.75 : 1
  const color = isLearning ? '#a78bfa' : category.color

  useFrame(({ camera, size }) => {
    const tipEl = labelRefs.current[`u-skiltip-${skill.id}`]
    if (hovered || selected) {
      positionLabel(tipEl, groupRef.current, camera, size, [0, 0, 0], 10)
    } else {
      hideLabel(tipEl)
    }
  })

  return (
    <group ref={groupRef} position={position}>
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
        onDoubleClick={(e) => {
          e.stopPropagation()
          if (!dragRef.current.down) return
          const d = dragRef.current
          d.down = false
          if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) return
          onFocus()
        }}
      >
        <sphereGeometry args={[1, 14, 14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || selected ? 0.85 : emphasized ? 0.4 : 0.2}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  )
}
