import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import useReducedMotion from '../../hooks/useReducedMotion'
import DatabaseModel from './DatabaseModel'
import FloatingShapes from './FloatingShapes'
import DataParticles from './DataParticles'

/** Tilts the whole scene towards the pointer anywhere in the window, and fits it to the canvas. */
function Rig({ animate, children }) {
  const group = useRef()
  const pointer = useRef({ x: 0, y: 0 })
  const { width, height } = useThree((s) => s.viewport)
  const scale = Math.min(1.12, width / 6.1, height / 5.6)

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame((_, delta) => {
    if (!animate) return
    const g = group.current
    const { x, y } = pointer.current
    g.rotation.y = MathUtils.damp(g.rotation.y, x * 0.42, 3, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.22 + y * 0.2, 3, delta)
    g.position.x = MathUtils.damp(g.position.x, x * 0.18, 2, delta)
    g.position.y = MathUtils.damp(g.position.y, -y * 0.12, 2, delta)
  })

  return <group ref={group} rotation-x={0.22} scale={scale}>{children}</group>
}

export default function HeroScene() {
  const reduced = useReducedMotion()
  const wrap = useRef(null)
  const [visible, setVisible] = useState(true)
  const [compact] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const animate = !reduced

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="h-full w-full" data-testid="hero-scene">
      <Canvas dpr={[1, compact ? 1.5 : 2]} camera={{ position: [0, 0, 8], fov: 42 }} gl={{ alpha: true, antialias: true }}
        frameloop={animate && visible ? 'always' : 'demand'} style={{ touchAction: 'pan-y' }}
        aria-label="Animated 3D model of a database connected to data nodes" role="img">
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 6, 5]} intensity={1.7} />
        <directionalLight position={[-5, -2, 2]} intensity={0.6} color="#E9D5FF" />
        <Rig animate={animate}>
          <DatabaseModel animate={animate} />
          <FloatingShapes animate={animate} compact={compact} />
          <DataParticles count={compact ? 60 : 150} animate={animate} />
        </Rig>
      </Canvas>
    </div>
  )
}
