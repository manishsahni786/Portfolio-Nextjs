'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { positionLabel, type LabelRefs } from '@/lib/three-label'
import { HERO_ORBITS, HERO_TECH_ITEMS, type HeroTechItem } from './heroData'

interface SceneProps {
  reducedMotion: boolean
  isMobile: boolean
  labelRefs: LabelRefs
  hoveredId: string | null
  onHoverChange: (id: string | null) => void
}

function TechBadge({
  item,
  reducedMotion,
  hovered,
  onHover,
  labelRefs,
}: {
  item: HeroTechItem
  reducedMotion: boolean
  hovered: boolean
  onHover: (id: string | null) => void
  labelRefs: LabelRefs
}) {
  const crystalRef = useRef<THREE.Mesh>(null)
  const anchorRef = useRef<THREE.Group>(null)
  const { invalidate } = useThree()
  const vec = useMemo(() => new THREE.Vector3(), [])
  const centerVec = useMemo(() => new THREE.Vector3(), [])
  const lastOpacityRef = useRef(-1)

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = 'pointer'
    } else {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  useEffect(() => {
    invalidate()
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered, invalidate])

  useFrame(({ camera, size }, delta) => {
    const mesh = crystalRef.current
    if (mesh) {
      const targetScale = hovered ? 1.5 : 1
      const next = THREE.MathUtils.damp(mesh.scale.x, targetScale, 10, delta)
      mesh.scale.setScalar(next)
      if (!reducedMotion) {
        mesh.rotation.y += delta * (hovered ? 2.4 : 0.8)
      }
    }

    if (anchorRef.current) {
      const pillEl = labelRefs.current[item.id]
      positionLabel(
        pillEl,
        anchorRef.current,
        camera,
        size,
        [0, 0.27, 0],
        7.3,
        hovered ? 1.1 : 1,
      )
      if (pillEl) {
        vec.setFromMatrixPosition(anchorRef.current.matrixWorld)
        vec.applyMatrix4(camera.matrixWorldInverse)
        centerVec.set(0, 0, 0).applyMatrix4(camera.matrixWorldInverse)
        const relZ = vec.z - centerVec.z
        const targetOpacity = THREE.MathUtils.clamp(0.42 + (relZ + 0.8) * 0.38, 0.42, 1)
        if (Math.abs(targetOpacity - lastOpacityRef.current) > 0.005) {
          pillEl.style.opacity = targetOpacity.toFixed(3)
          lastOpacityRef.current = targetOpacity
        }
      }
    }
  })

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    onHover(item.id)
  }

  const handleOut = () => {
    onHover(null)
  }

  const orbit = HERO_ORBITS[item.orbit]

  return (
    <group ref={anchorRef} position={[orbit.radius, 0, 0]}>
      <mesh ref={crystalRef}>
        <octahedronGeometry args={[0.105, 0]} />
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={hovered ? 1.2 : 0.7}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      <mesh scale={1.85}>
        <octahedronGeometry args={[0.105, 0]} />
        <meshBasicMaterial
          color={item.color}
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        position={[0, 0.1, 0]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
      >
        <sphereGeometry args={[0.42, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}

function OrbitalSystem({
  reducedMotion,
  labelRefs,
  hoveredId,
  onHoverChange,
}: {
  reducedMotion: boolean
  labelRefs: LabelRefs
  hoveredId: string | null
  onHoverChange: (id: string | null) => void
}) {
  const spinRefs = useRef<(THREE.Group | null)[]>([])
  const precessionRefs = useRef<(THREE.Group | null)[]>([])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    HERO_ORBITS.forEach((orbit, i) => {
      const spin = spinRefs.current[i]
      if (spin) {
        spin.rotation.y = reducedMotion ? i * 0.7 : t * orbit.speed
      }
      const precession = precessionRefs.current[i]
      if (precession && !reducedMotion) {
        const dir = i % 2 === 0 ? 1 : -1
        precession.rotation.y = t * 0.085 * dir
        precession.rotation.z = Math.sin(t * 0.22 + i * 1.7) * 0.07
      }
    })
  }, -1)

  return (
    <>
      {HERO_ORBITS.map((orbit, i) => {
        const items = HERO_TECH_ITEMS.filter((item) => item.orbit === i)
        const trailZRot = orbit.speed >= 0 ? 0.08 : -0.96
        const trailArc = 0.88
        return (
          <group
            key={i}
            ref={(el) => {
              precessionRefs.current[i] = el
            }}
          >
            <group rotation={orbit.tilt}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[orbit.radius, 0.009, 12, 128]} />
                <meshBasicMaterial color={orbit.color} transparent opacity={0.28} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[orbit.radius, 0.03, 8, 128]} />
                <meshBasicMaterial
                  color={orbit.color}
                  transparent
                  opacity={0.06}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>

              <group
                ref={(el) => {
                  spinRefs.current[i] = el
                }}
              >
                <mesh position={[orbit.radius, 0, 0]}>
                  <sphereGeometry args={[0.042, 12, 12]} />
                  <meshBasicMaterial color={orbit.color} />
                </mesh>
                <mesh position={[-orbit.radius, 0, 0]}>
                  <sphereGeometry args={[0.028, 10, 10]} />
                  <meshBasicMaterial color={orbit.color} transparent opacity={0.7} />
                </mesh>
                {items.map((item) => (
                  <group key={item.id} rotation={[0, item.angleOffset, 0]}>
                    <mesh rotation={[Math.PI / 2, 0, trailZRot]}>
                      <torusGeometry args={[orbit.radius, 0.018, 8, 48, trailArc]} />
                      <meshBasicMaterial
                        color={orbit.color}
                        transparent
                        opacity={0.8}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                      />
                    </mesh>
                    <mesh
                      rotation={[Math.PI / 2, 0, trailZRot - (orbit.speed >= 0 ? 0.06 : -0.12)]}
                    >
                      <torusGeometry args={[orbit.radius, 0.011, 8, 48, trailArc * 0.75]} />
                      <meshBasicMaterial
                        color={orbit.color}
                        transparent
                        opacity={0.45}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                      />
                    </mesh>
                    <TechBadge
                      item={item}
                      reducedMotion={reducedMotion}
                      hovered={hoveredId === item.id}
                      onHover={onHoverChange}
                      labelRefs={labelRefs}
                    />
                  </group>
                ))}
              </group>
            </group>
          </group>
        )
      })}
    </>
  )
}

function CoreSphere({
  reducedMotion,
  labelRefs,
}: {
  reducedMotion: boolean
  labelRefs: LabelRefs
}) {
  const spinRef = useRef<THREE.Group>(null)
  const cageRef = useRef<THREE.Mesh>(null)
  const gyroRef = useRef<THREE.Group>(null)
  const anchorRef = useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return
    if (spinRef.current) spinRef.current.rotation.y += delta * 0.12
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.06
      cageRef.current.rotation.z = clock.getElapsedTime() * 0.04
    }
    if (gyroRef.current) gyroRef.current.rotation.y -= delta * 0.32
  })

  useFrame(({ camera, size }) => {
    positionLabel(
      labelRefs.current['hero-core'],
      anchorRef.current,
      camera,
      size,
      [0, 0, 0],
      7.3,
    )
  })

  return (
    <group>
      <group ref={anchorRef} />
      <group ref={spinRef}>
        <mesh>
          <sphereGeometry args={[1.3, 64, 64]} />
          <meshPhysicalMaterial
            color="#0c1b3d"
            metalness={0.52}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.35}
            emissive="#1d4ed8"
            emissiveIntensity={0.14}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.305, 3]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.055} />
        </mesh>
      </group>

      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.52, 1]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.08} />
      </mesh>

      <group rotation={[0.72, 0.1, -0.38]}>
        <group ref={gyroRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.64, 0.011, 12, 128]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
          </mesh>
          <mesh position={[1.64, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
          <mesh position={[-1.64, 0, 0]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#8b5cf6" />
          </mesh>
        </group>
      </group>

      <mesh scale={1.08}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.11}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh scale={1.24}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.045}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

    </group>
  )
}

function StarParticles({ count }: { count: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const instances = useMemo(() => {
    const dummy = new THREE.Object3D()
    const palette = ['#3b82f6', '#22d3ee', '#8b5cf6', '#60a5fa']
    return Array.from({ length: count }, (_, i) => {
      const goldenAngle = Math.PI * (3 - Math.sqrt(5))
      const y = 1 - (i / Math.max(count - 1, 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      const r = 3.7 + ((i * 37) % 19) * 0.085
      dummy.position.set(
        Math.cos(theta) * radiusAtY * r,
        y * r * 0.8,
        Math.sin(theta) * radiusAtY * r
      )
      const s = 0.6 + ((i * 13) % 7) * 0.12
      dummy.scale.setScalar(s)
      dummy.updateMatrix()
      return { matrix: dummy.matrix.clone(), color: new THREE.Color(palette[i % palette.length]) }
    })
  }, [count])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    instances.forEach((inst, i) => {
      mesh.setMatrixAt(i, inst.matrix)
      mesh.setColorAt(i, inst.color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [instances])

  useFrame(({ clock }) => {
    if (!groupRef.current || count === 0) return
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.035
  })

  if (count === 0) return null

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.026, 8, 8]} />
        <meshBasicMaterial transparent opacity={0.8} toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

export default function DeveloperIdentity({
  reducedMotion,
  isMobile,
  labelRefs,
  hoveredId,
  onHoverChange,
}: SceneProps) {
  const parallaxRef = useRef<THREE.Group>(null)
  const floatRef = useRef<THREE.Group>(null)
  const { invalidate } = useThree()

  useEffect(() => {
    invalidate()
  }, [invalidate, reducedMotion, labelRefs])

  useFrame(({ pointer, clock }, delta) => {
    if (parallaxRef.current) {
      const targetY = reducedMotion ? 0 : pointer.x * 0.26
      const targetX = reducedMotion ? 0 : -pointer.y * 0.18
      parallaxRef.current.rotation.y = THREE.MathUtils.damp(
        parallaxRef.current.rotation.y,
        targetY,
        4,
        delta
      )
      parallaxRef.current.rotation.x = THREE.MathUtils.damp(
        parallaxRef.current.rotation.x,
        targetX,
        4,
        delta
      )
    }
    if (floatRef.current) {
      floatRef.current.position.y = reducedMotion ? 0 : Math.sin(clock.getElapsedTime() * 0.7) * 0.1
    }
  }, -2)

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} color="#93c5fd" />
      <directionalLight position={[-5, -4, 4]} intensity={1.5} color="#c4b5fd" />
      <pointLight position={[0, 4, -5]} intensity={28} distance={14} color="#22d3ee" />
      <pointLight position={[4, -2, 3]} intensity={16} distance={12} color="#3b82f6" />

      <Environment resolution={128} frames={1} background={false}>
        <Lightformer form="ring" intensity={3} color="#60a5fa" position={[4, 3, 5]} scale={3} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.5} color="#38bdf8" position={[-5, 2, 4]} scale={[4, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.5} color="#a78bfa" position={[0, -5, -4]} scale={[6, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[0, 6, 3]} scale={[6, 2, 1]} target={[0, 0, 0]} />
      </Environment>

      <group ref={parallaxRef}>
        <group ref={floatRef}>
          <CoreSphere reducedMotion={reducedMotion} labelRefs={labelRefs} />
          <OrbitalSystem
            reducedMotion={reducedMotion}
            labelRefs={labelRefs}
            hoveredId={hoveredId}
            onHoverChange={onHoverChange}
          />
        </group>
        <StarParticles count={isMobile ? 34 : 90} />
      </group>
    </>
  )
}
