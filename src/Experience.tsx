import React, { useRef, useState } from "react";
import * as THREE from "three";
import {
  OrbitControls,
  TransformControls,
  PivotControls,
  Html,
  Text,
  Float,
  MeshReflectorMaterial,
} from "@react-three/drei";

function Experience() {
  const cubeRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  //This reference will give us direct access to the mesh

  return (
    <>
      <OrbitControls makeDefault />
      <directionalLight position={[1, 2, 3]} intensity={4.5} />
      <ambientLight intensity={0.5} />
      <PivotControls anchor={[0, 0, 0]} depthTest={false} lineWidth={2}>
        <mesh ref={sphereRef} position-x={-2}>
          <sphereGeometry />
          <meshStandardMaterial color="orange" />
          <Html
            position={[-0.5, -1, 0]}
            wrapperClass="label"
            center
            occlude={[sphereRef, cubeRef]}
          >
            Mueve el anillo 🖐️
          </Html>
        </mesh>
      </PivotControls>
      <mesh ref={cubeRef} position-x={2}>
        <boxGeometry />
        <meshStandardMaterial color="mediumpurple" />
      </mesh>
      <TransformControls
        object={cubeRef as React.RefObject<THREE.Object3D>}
        mode="translate"
      />

      <mesh position-y={-1} rotation-x={-Math.PI * 0.5} scale={10}>
        <planeGeometry />
        <MeshReflectorMaterial
          resolution={512}
          blur={[1000, 1000]}
          mixBlur={1}
          mirror={0.75}
          color={"greenyellow"}
        />
      </mesh>
      <Float>
        <Text
          maxWidth={5}
          font="./Bangers-Regular.ttf"
          fontSize={1}
          position-y={2}
          color="salmon"
        >
          Mueve los objetos 🖐️
        </Text>
      </Float>
    </>
  );
}

export default Experience;
