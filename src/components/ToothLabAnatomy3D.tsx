"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "https://grab3d.com/dl/human-tooth/human-tooth-light.glb";

function AnatomicalTooth({ progress }: { progress: number }) {
  const { scene } = useGLTF(MODEL);
  const uniforms = useRef<any>(null);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    clone.position.sub(center);
    clone.scale.setScalar(2.65 / Math.max(size.x, size.y, size.z));
    clone.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const list = Array.isArray(node.material) ? node.material : [node.material];
      node.material = list.map((base) => {
        const material = (base as THREE.MeshStandardMaterial).clone();
        material.onBeforeCompile = (shader) => {
          shader.uniforms.uDecay = { value: 0 };
          shader.uniforms.uFill = { value: 0 };
          uniforms.current = { decay: shader.uniforms.uDecay, fill: shader.uniforms.uFill };
          shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vToothLocal;\n").replace("#include <begin_vertex>", "#include <begin_vertex>\nvToothLocal = position;\n");
          shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uDecay;\nuniform float uFill;\nvarying vec3 vToothLocal;\n");
          const effect = "float grooves = smoothstep(0.20, 0.015, abs(vToothLocal.x * 5.0 + sin(vToothLocal.z * 9.0) * 0.16));\n" +
            "float crownZone = smoothstep(-0.05, 0.30, vToothLocal.y) * (1.0 - smoothstep(0.32, 0.62, vToothLocal.y));\n" +
            "float stain = grooves * crownZone * (0.82 + 0.18 * sin(vToothLocal.x * 31.0 + vToothLocal.z * 27.0)) * uDecay;\n" +
            "float cavity = smoothstep(0.19, 0.02, length(vToothLocal.xz - vec2(0.02, 0.04))) * crownZone * uDecay;\n" +
            "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.20, 0.075), stain * 0.9);\n" +
            "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.075, 0.035), cavity * 0.96);\n" +
            "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.91, 0.86, 0.74), uFill * cavity);\n";
          shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + effect).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.76, uDecay * 0.8);\n");
        };
        material.customProgramCacheKey = () => "tooth-lab-shader-v1";
        material.needsUpdate = true;
        return material;
      });
    });
    return clone;
  }, [scene]);

  useFrame(() => {
    if (!uniforms.current) return;
    const decay = THREE.MathUtils.clamp((progress - 0.2) / 0.25, 0, 1);
    const fill = THREE.MathUtils.clamp((progress - 0.45) / 0.25, 0, 1);
    uniforms.current.decay.value = decay * (1 - fill);
    uniforms.current.fill.value = fill;
  });

  const crownProgress = THREE.MathUtils.clamp((progress - 0.7) / 0.3, 0, 1);
  return <group>
    <primitive object={model} />
    <mesh position={[0, 1.15 + (1 - crownProgress) * 0.75, 0]} scale={[0.68, 0.34, 0.58]} castShadow>
      <cylinderGeometry args={[0.56, 0.7, 0.42, 64]} />
      <meshPhysicalMaterial color="#eee9df" roughness={0.19} metalness={0.02} clearcoat={0.85} transparent opacity={crownProgress} />
    </mesh>
  </group>;
}

export default function ToothLabAnatomy3D({ progress }: { progress: number }) {
  return <div className="h-[390px] w-full sm:h-[440px]">
    <Canvas camera={{ position: [0, 0.2, 4.8], fov: 35 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} />
      <Suspense fallback={null}>
        <AnatomicalTooth progress={progress} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.55} minDistance={3.2} maxDistance={7} />
    </Canvas>
  </div>;
}

useGLTF.preload(MODEL);
