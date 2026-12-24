import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Object3D } from 'three'

/** Data packets spiralling upwards around the database, drawn as one instanced mesh. */
export default function DataParticles({ count, animate }) {
  const mesh = useRef()
  const dummy = useMemo(() => new Object3D(), [])
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({
    angle: i * 2.399, radius: 1.55 + ((i * 37) % 100) / 80, offset: ((i * 61) % 100) / 100, speed: 0.04 + ((i * 13) % 10) / 220,
  })), [count])
  const time = useRef(0)

  const place = () => {
    seeds.forEach((s, i) => {
      const t = (s.offset + time.current * s.speed) % 1
      const a = s.angle + time.current * 0.15
      dummy.position.set(Math.cos(a) * s.radius, t * 5 - 2.5, Math.sin(a) * s.radius)
      dummy.scale.setScalar(Math.sin(t * Math.PI) * 0.045 + 0.005)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  }

  useFrame((_, delta) => {
    if (animate) time.current += delta
    place()
  })

  const setup = (m) => {
    mesh.current = m
    if (!m) return
    const colors = ['#2DD4BF', '#FF8A75', '#c4a1f5'].map((c) => new Color(c))
    for (let i = 0; i < count; i++) m.setColorAt(i, colors[i % 3])
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }

  return (
    <instancedMesh ref={setup} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}
