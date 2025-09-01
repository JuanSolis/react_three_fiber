import React, { useRef, useState } from "react";
import { useFrame, extend, useThree } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as THREE from "three";

extend({ OrbitControls });
function Experience() {
  const { camera, gl } = useThree();
  // This reference will give us direct access to the mesh
  const torusKnotMeshRef = useRef<THREE.Mesh>(null);
  const torusMeshRef = useRef<THREE.Mesh>(null);

  // Set up state for the hovered and active state
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);
  // Subscribe this component to the render-loop, rotate the mesh every frame
  useFrame((state, delta) => {
    const angle = state.clock.elapsedTime;

    state.camera.position.x = Math.sin(angle) * 6;
    state.camera.position.z = Math.cos(angle) * 6;
    state.camera.lookAt(0, 0, 0);
    if (torusKnotMeshRef.current) {
      torusKnotMeshRef.current.rotation.x += delta;
    }
    if (torusMeshRef.current) {
      torusMeshRef.current.rotation.x += delta;
    }
  });

  return (
    <>
      {/* <orbitControls args={[camera, gl.domElement]} /> */}
      <directionalLight position={[1, 2, 3]} intensity={4.5} />
      <ambientLight intensity={1.5} />
      <group>
        <mesh position-x={-2} ref={torusMeshRef}>
          <torusGeometry />
          <meshStandardMaterial color="orange" />
        </mesh>
        <mesh position-x={2} ref={torusKnotMeshRef} scale={active ? 1.5 : 1}>
          <torusGeometry />
          <meshStandardMaterial color="mediumpurple" />
        </mesh>
      </group>
      <mesh position-y={-2} rotation-x={-Math.PI * 0.5} scale={10}>
        <planeGeometry />
        <meshStandardMaterial color="greenyellow" />
      </mesh>
    </>
  );
}

export default Experience;
