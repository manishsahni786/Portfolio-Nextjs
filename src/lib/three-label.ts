import type { RefObject } from 'react'
import * as THREE from 'three'

export type LabelElementMap = Record<string, HTMLDivElement | null>
export type LabelRefs = RefObject<LabelElementMap>

export function labelRefCallback(ref: LabelRefs, id: string) {
  return (el: HTMLDivElement | null) => {
    ref.current[id] = el
  }
}

const _world = new THREE.Vector3()
const _camSpace = new THREE.Vector3()

export function positionLabel(
  el: HTMLDivElement | null | undefined,
  object: THREE.Object3D | null,
  camera: THREE.Camera,
  size: { width: number; height: number },
  localOffset: [number, number, number] = [0, 0, 0],
  distanceFactor?: number,
  extraScale = 1,
): number {
  if (!el || !object) return 0

  object.updateWorldMatrix(true, false)
  camera.updateMatrixWorld()
  _world.set(localOffset[0], localOffset[1], localOffset[2]).applyMatrix4(object.matrixWorld)
  _camSpace.copy(_world).applyMatrix4(camera.matrixWorldInverse)
  const camZ = _camSpace.z

  if (camZ > -0.15) {
    if (el.style.display !== 'none') el.style.display = 'none'
    return camZ
  }

  if (el.style.display !== '') el.style.display = ''
  if (el.style.visibility !== 'visible') el.style.visibility = 'visible'

  const dist = camera.position.distanceTo(_world)
  _world.project(camera)
  const x = (_world.x * 0.5 + 0.5) * size.width
  const y = (-_world.y * 0.5 + 0.5) * size.height

  let scale = extraScale
  if (distanceFactor !== undefined && camera instanceof THREE.PerspectiveCamera) {
    const fovFactor = 2 * Math.tan((camera.fov * Math.PI) / 360) * Math.max(dist, 0.1)
    scale *= distanceFactor / fovFactor
  }

  const nextTransform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) scale(${scale.toFixed(3)})`
  if (el.style.transform !== nextTransform) el.style.transform = nextTransform
  return camZ
}

export function hideLabel(el: HTMLDivElement | null | undefined) {
  if (el && el.style.display !== 'none') el.style.display = 'none'
}
