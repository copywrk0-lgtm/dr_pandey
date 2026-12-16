 "use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function ToothModel({ stage }: { stage: string }) {
  const { scene } = useGLTF("/models/tooth.glb");
  const clone = scene.clone(true);
  clone.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.material = object.material.clone();
      const material = object.material as THREE.MeshStandardMaterial;
      material.color.set(stage === "crowned" ? "#d6cbb7" : stage === "filled" ? "#eee7d9" : "#f8f4eb");
      material.clippingPlanes = [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0)];
      material.clipShadows = true;
    }
  });
  return <primitive object={clone} scale={2.1} />;
}

export default function Tooth3D({ stage }: { stage: string }) {
  return (
    <div className="h-[340px] w-full">
      <Canvas gl={{ localClippingEnabled: true }} camera={{ position: [0, 0, 5], fov: 38 }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Suspense fallback={null}>
          <ToothModel stage={stage} />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}
