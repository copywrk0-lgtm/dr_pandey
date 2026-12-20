"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Tooth({ progress }: { progress: number }) {
  const geometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.00, -1.28), new THREE.Vector2(0.13, -1.18),
    new THREE.Vector2(0.22, -0.72), new THREE.Vector2(0.34, -0.30),
    new THREE.Vector2(0.48, 0.00), new THREE.Vector2(0.58, 0.24),
    new THREE.Vector2(0.55, 0.48), new THREE.Vector2(0.42, 0.70),
    new THREE.Vector2(0.20, 0.78), new THREE.Vector2(0.00, 0.80),
  ], 64), []);
  const cavity = THREE.MathUtils.smoothstep(progress, 0.2, 0.45);
  const filled = THREE.MathUtils.smoothstep(progress, 0.45, 0.7);
  const crowned = THREE.MathUtils.smoothstep(progress, 0.7, 1);
  const color = new THREE.Color("#f1eadb").lerp(new THREE.Color("#b78b55"), cavity * 0.3);
  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.32 + cavity * 0.28} clearcoat={0.45} />
      </mesh>
      <mesh position={[0, 0.56, 0.02]} scale={[0.24, 0.12, 0.24]} visible={cavity > 0.02}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color={filled > 0.5 ? "#e9ddc8" : "#56372b"} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.04 + (1 - crowned) * 0.9, 0]} scale={[1, 0.34, 0.9]} visible={crowned > 0.001}>
        <sphereGeometry args={[0.58, 48, 32]} />
        <meshPhysicalMaterial color="#eeeae1" roughness={0.2} clearcoat={0.9} transparent opacity={crowned} />
      </mesh>
    </group>
  );
}

export default function ToothLabModel({ progress }: { progress: number }) {
  return (
    <div className="h-[360px] w-full sm:h-[430px]">
      <Canvas camera={{ position: [0, 0.05, 4.7], fov: 37 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 4, 5]} intensity={2.15} castShadow />
        <Tooth progress={progress} />
        <Environment preset="studio" />
        <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.45} minDistance={3.2} maxDistance={6.5} />
      </Canvas>
    </div>
  );
}
