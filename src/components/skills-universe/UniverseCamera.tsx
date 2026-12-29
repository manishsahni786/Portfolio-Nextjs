'use client'

import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import { DEFAULT_CAMERA } from '@/types/skills-universe'
import type { ZoomCommand } from '@/types/skills-universe'

interface UniverseCameraProps {
  focusTarget: [number, number, number] | null
  focusNonce: number
  resetToken: number
  zoomCommand: ZoomCommand | null
  reducedMotion?: boolean
  enabled?: boolean
}

export default function UniverseCamera({
  focusTarget,
  focusNonce,
  resetToken,
  zoomCommand,
  reducedMotion = false,
  enabled = true,
}: UniverseCameraProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera, gl } = useThree()
  const animating = useRef(false)
  const goalTarget = useRef(new THREE.Vector3(...DEFAULT_CAMERA.target))
  const goalPos = useRef(new THREE.Vector3(...DEFAULT_CAMERA.position))
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    camera.position.set(...DEFAULT_CAMERA.position)
    initialized.current = true
  }, [camera])

  useEffect(() => {
    const canvas = gl.domElement
    const writeDistance = () => {
      const controls = controlsRef.current
      const d = controls ? camera.position.distanceTo(controls.target) : DEFAULT_CAMERA.distance
      canvas.dataset.cameraDistance = d.toFixed(2)
    }
    writeDistance()
    const raf = requestAnimationFrame(writeDistance)
    const controls = controlsRef.current
    controls?.addEventListener('change', writeDistance)
    const interval = window.setInterval(writeDistance, 500)
    return () => {
      cancelAnimationFrame(raf)
      window.clearInterval(interval)
      controls?.removeEventListener('change', writeDistance)
    }
  }, [camera, gl])

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls || !focusTarget) return

    goalTarget.current.set(...focusTarget)
    const dir = camera.position.clone().sub(controls.target)
    if (dir.lengthSq() < 0.0001) dir.set(0, 0.2, 1)
    dir.normalize()
    const dist = THREE.MathUtils.clamp(camera.position.distanceTo(controls.target), 4.5, 11)
    goalPos.current.copy(goalTarget.current).addScaledVector(dir, dist)
    animating.current = true
  }, [focusTarget, focusNonce, camera])

  useEffect(() => {
    goalTarget.current.set(...DEFAULT_CAMERA.target)
    goalPos.current.set(...DEFAULT_CAMERA.position)
    animating.current = true
  }, [resetToken])

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls || !zoomCommand) return
    animating.current = false
    const offset = camera.position.clone().sub(controls.target)
    const dist = offset.length() || DEFAULT_CAMERA.distance
    const next = THREE.MathUtils.clamp(dist + zoomCommand.delta, 4, 22)
    offset.setLength(next)
    camera.position.copy(controls.target).add(offset)
    controls.update()
  }, [zoomCommand, camera])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls || !animating.current) return

    const lerp = reducedMotion ? 1 : 1 - Math.exp(-4.5 * delta)
    camera.position.lerp(goalPos.current, lerp)
    controls.target.lerp(goalTarget.current, lerp)
    controls.update()

    if (
      camera.position.distanceTo(goalPos.current) < 0.05 &&
      controls.target.distanceTo(goalTarget.current) < 0.05
    ) {
      camera.position.copy(goalPos.current)
      controls.target.copy(goalTarget.current)
      controls.update()
      animating.current = false
    }
  }, -2)

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={enabled}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.55}
      zoomSpeed={0.7}
      panSpeed={0.5}
      minDistance={4}
      maxDistance={22}
      maxPolarAngle={Math.PI * 0.82}
      minPolarAngle={Math.PI * 0.18}
      enablePan
      makeDefault
      onStart={() => {
        animating.current = false
      }}
    />
  )
}
