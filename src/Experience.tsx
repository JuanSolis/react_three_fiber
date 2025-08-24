import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Experience() {
  // This reference will give us direct access to the mesh
  const meshRef = useRef<THREE.Mesh>(null);
  // Set up state for the hovered and active state
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);
  // Subscribe this component to the render-loop, rotate the mesh every frame
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta;
    }
  }); 

  return (
    <>
      <mesh
        rotation={[0, 0, 0]}
        ref={meshRef}
        scale={active ? 1.5 : 1}
        onPointerOver={(event) => {setHover(true), setActive(!active)}}
        onPointerOut={(event) => {setHover(false), setActive(!active)}}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <torusKnotGeometry />
        <meshNormalMaterial
          args={[
            {
              flatShading: hovered ? false : true,
              wireframe: false,
            },
          ]}
        />
      </mesh>
    </>
  );
}

export default Experience;
