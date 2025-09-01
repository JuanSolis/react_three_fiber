import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Experience from './Experience.tsx'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Canvas
    dpr={[1,2]}
    gl={{ 
      antialias: true,
      toneMapping:  THREE.ACESFilmicToneMapping,
      outputColorSpace: THREE.SRGBColorSpace
     }}
    orthographic
     camera={{
      fov: 45,
      zoom: 90,
      near: 0.1,
      far: 200,
      position: [3, 2, 6]
    }}>
      <Experience />
    </Canvas>
  </StrictMode>
)
