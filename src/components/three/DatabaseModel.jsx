import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const tiers = [
  { y: 0.88, color: '#A7F3D0' },
  { y: 0, color: '#FFDAB9' },
  { y: -0.88, color: '#E9D5FF' },
]

export default function DatabaseModel({ animate }) {
  const group = useRef()
  useFrame((state, delta) => {
    if (!animate) return
    group.current.rotation.y += delta * 0.32
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08
  })
  return (
    <group ref={group}>
      {tiers.map(({ y, color }) => (
        <group key={y} position-y={y}>
          <mesh>
            <cylinderGeometry args={[1.15, 1.15, 0.66, 64]} />
            <meshStandardMaterial color={color} roughness={0.32} metalness={0.08} />
          </mesh>
          <mesh position-y={0.335} rotation-x={Math.PI / 2}>
            <torusGeometry args={[1.11, 0.045, 12, 80]} />
            <meshStandardMaterial color="#FFFDF8" roughness={0.2} />
          </mesh>
          {/* status lights, so rotation reads clearly */}
          {[0, 0.28, 0.56].map((a) => (
            <mesh key={a} position={[Math.sin(a) * 1.16, 0, Math.cos(a) * 1.16]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color="#2DD4BF" emissive="#2DD4BF" emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
