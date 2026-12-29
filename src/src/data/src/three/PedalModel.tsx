import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { parts, type PartId } from '../data/parts'
type Props = { exploded?: boolean; selected?: PartId; onSelect?: (id: PartId) => void; spin?: boolean }
const discs = [-.9,-.3,.3,.9]
export default function PedalModel({ exploded=false, selected, onSelect, spin=true }: Props) {
  const groups = useRef<Partial<Record<PartId, THREE.Group>>>({})
  const rotor = useRef<THREE.Group[]>([])
  const press = useRef<THREE.Group>(null)
  const sparks = useRef<THREE.Group>(null)
  const angle = useRef(0)
  useFrame(({ clock }, dt) => {
    if (spin) angle.current += dt * 2.2
    rotor.current.forEach(g => g && (g.rotation.z = -angle.current))
    const push = Math.max(0, Math.sin(angle.current))
    if (press.current) press.current.position.y = -push * .07
    parts.forEach(p => { const g = groups.current[p.id]; if (g) g.position.y = THREE.MathUtils.damp(g.position.y, exploded ? p.lift : 0, 5, dt) })
    sparks.current?.children.forEach((s, i) => {
      const t = (clock.elapsedTime * .35 + i / 14) % 1
      s.position.set(.9 + t * 1.5, -.72, .75); s.visible = spin && !exploded
    })
  })
  const mat = (id: PartId, color: string) => <meshStandardMaterial color={color} metalness={.65} roughness={.3} emissive="#35e4ff" emissiveIntensity={selected === id ? .55 : 0} />
  const Part = (id: PartId, children: ReactNode) => (
    <group ref={g => { if (g) groups.current[id] = g }} onClick={e => { e.stopPropagation(); onSelect?.(id) }}>{children}</group>
  )
  const spinRef = (i: number) => (g: THREE.Group | null) => { if (g) rotor.current[i] = g }
  return (
    <group position={[0,-.1,0]}>
      <mesh position={[0,-1.15,0]}><boxGeometry args={[4.4,.15,1.8]} /><meshStandardMaterial color="#1a2744" /></mesh>
      {[-1.5,1.5].map(x => <mesh key={x} position={[x,-.3,0]}><boxGeometry args={[.18,1.6,.3]} /><meshStandardMaterial color="#34466e" /></mesh>)}
      {Part('shaft', <group position={[0,.45,0]}><group ref={spinRef(0)}>
        <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.09,.09,3.5,24]} />{mat('shaft','#c9d6ee')}</mesh>
        {discs.map(x => <mesh key={x} position={[x,-.12,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.3,.3,.14,32]} />{mat('shaft','#8fa3c8')}</mesh>)}
      </group></group>)}
      {[1,-1].map((s,i) => <group key={s} position={[s*1.82,.45,0]}><group ref={spinRef(i+1)}>
        {Part('crank', <mesh position={[0,s*.35,0]}><boxGeometry args={[.12,.8,.16]} />{mat('crank','#7d8fb5')}</mesh>)}
        {Part('pedals', <mesh position={[s*.28,s*.7,0]}><boxGeometry args={[.45,.12,.4]} />{mat('pedals','#35b8e8')}</mesh>)}
      </group></group>)}
      {Part('plate', <group ref={press}><mesh position={[0,-.14,0]}><boxGeometry args={[2.5,.12,.9]} />{mat('plate','#56688f')}</mesh></group>)}
      {Part('piezo', discs.map(x => <group key={x} position={[x,-.95,0]}>
        <mesh><cylinderGeometry args={[.26,.26,.08,32]} />{mat('piezo','#c79a3b')}</mesh>
        <mesh position={[0,.07,0]}><cylinderGeometry args={[.17,.17,.06,32]} />{mat('piezo','#eef2f8')}</mesh>
        <mesh position={[0,.38,0]}><cylinderGeometry args={[.05,.05,.55,12]} /><meshStandardMaterial color="#56688f" /></mesh>
      </group>))}
      {Part('wires', <>
        <mesh position={[.75,-1.02,.75]}><boxGeometry args={[3.3,.04,.04]} />{mat('wires','#6ff0b0')}</mesh>
        {discs.map(x => <mesh key={x} position={[x,-1.02,.48]}><boxGeometry args={[.03,.03,.55]} />{mat('wires','#6ff0b0')}</mesh>)}
      </>)}
      {Part('storage', <group position={[2.55,-.8,.6]}>
        <mesh><boxGeometry args={[.6,.45,.6]} />{mat('storage','#15533f')}</mesh>
        <mesh position={[0,.42,0]}><cylinderGeometry args={[.15,.15,.4,24]} />{mat('storage','#2b6fd6')}</mesh>
      </group>)}
      <group ref={sparks} position={[0,-.25,0]}>{Array.from({length:14},(_,i)=><mesh key={i}><sphereGeometry args={[.035,8,8]} /><meshBasicMaterial color="#35e4ff" /></mesh>)}</group>
    </group>
  )
}
