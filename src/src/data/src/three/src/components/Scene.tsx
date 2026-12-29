import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { ComponentProps } from 'react'
import PedalModel from '../three/PedalModel'
export default function Scene({ zoom=false, ...props }: ComponentProps<typeof PedalModel> & { zoom?: boolean }) {
  return (
    <Canvas camera={{ position:[4,2.2,6], fov:42 }} dpr={[1,1.75]}>
      <ambientLight intensity={.8} />
      <directionalLight position={[4,6,5]} intensity={2.2} />
      <pointLight position={[-4,1,-3]} color="#35e4ff" intensity={25} />
      <PedalModel {...props} />
      <OrbitControls enableZoom={zoom} enablePan={false} minDistance={4} maxDistance={12} />
    </Canvas>
  )
}
