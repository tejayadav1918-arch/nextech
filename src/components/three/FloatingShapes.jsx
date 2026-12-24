import { Float, Line, RoundedBox } from '@react-three/drei'

const nodes = [
  [-2.3, 1.35, -0.4], [2.25, 1.55, -0.8], [2.5, -0.7, 0.2], [-2.45, -0.9, 0], [0.4, 2.35, -1], [-0.5, -2.2, -0.3],
]
const links = [[0, 4], [4, 1], [1, 2], [2, 5], [5, 3], [3, 0]]

const Mat = ({ color }) => <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />

export default function FloatingShapes({ animate, compact }) {
  const speed = animate ? 1.6 : 0
  return (
    <group>
      {links.map(([a, b]) => <Line key={`${a}-${b}`} points={[nodes[a], nodes[b]]} color="#2DD4BF" lineWidth={1.2} transparent opacity={0.55} />)}
      {nodes.map((p, i) => (
        <group key={i}>
          <Line points={[p, [0, 0, 0]]} color="#94A3B8" lineWidth={0.8} transparent opacity={0.3} />
          <mesh position={p}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <Mat color={['#2DD4BF', '#FF8A75', '#A7F3D0'][i % 3]} />
          </mesh>
        </group>
      ))}

      {[[-1.9, 0.3, 1, '#2DD4BF', 0.46], [1.9, 0.55, 0.9, '#FFDAB9', 0.4], [1.35, -1.7, 0.6, '#A7F3D0', 0.5], [-1.4, 1.95, 0, '#E9D5FF', 0.34]].map(([x, y, z, c, s]) => (
        <Float key={`${x}${y}`} speed={speed} rotationIntensity={1.2} floatIntensity={0.8}>
          <RoundedBox args={[s, s, s]} radius={0.07} position={[x, y, z]} rotation={[0.5, 0.6, 0]}><Mat color={c} /></RoundedBox>
        </Float>
      ))}

      <Float speed={speed} rotationIntensity={2}>
        <mesh position={[1.65, 1.9, -0.2]} rotation={[0.9, 0.4, 0]}>
          <torusGeometry args={[0.38, 0.12, 18, 48]} /><Mat color="#E9D5FF" />
        </mesh>
      </Float>
      {!compact && (
        <Float speed={speed} rotationIntensity={2}>
          <mesh position={[-1.8, -1.85, 0.4]} rotation={[1.2, 0.2, 0]}>
            <torusGeometry args={[0.3, 0.1, 18, 48]} /><Mat color="#FFDAB9" />
          </mesh>
        </Float>
      )}
      {[[-2.75, 0.45, -1, '#FFDAB9', 0.28], [2.7, 0.55, -1.4, '#A7F3D0', 0.33], [0.9, -2.3, 0.2, '#FF8A75', 0.17]].map(([x, y, z, c, r]) => (
        <Float key={`${x}${y}`} speed={speed} floatIntensity={1.4}>
          <mesh position={[x, y, z]}><sphereGeometry args={[r, 32, 32]} /><Mat color={c} /></mesh>
        </Float>
      ))}
    </group>
  )
}
