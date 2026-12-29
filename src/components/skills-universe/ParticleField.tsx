'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count: number
  reducedMotion?: boolean
}

export default function ParticleField({ count, reducedMotion = false }: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const seeds = useMemo(() => {
    const arr: { x: number; y: number; z: number; s: number; speed: number }[] = []
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta) * 0.45,
        z: r * Math.cos(phi),
        s: 0.015 + Math.random() * 0.025,
        speed: 0.05 + Math.random() * 0.12,
      })
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh || count === 0) return
    const t = reducedMotion ? 0 : clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const p = seeds[i]
      dummy.position.set(p.x, p.y + Math.sin(t * p.speed + i) * 0.08, p.z)
      dummy.scale.setScalar(p.s)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  if (count === 0) return null

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#94a3b8" transparent opacity={0.35} depthWrite={false} />
    </instancedMesh>
  )
}
