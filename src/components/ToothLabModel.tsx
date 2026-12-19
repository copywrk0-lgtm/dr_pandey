 "use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const TOOTH_MODEL = "https://grab3d.com/dl/human-tooth/human-tooth-light.glb";

type ShaderUniforms = {
  decay: { value: number };
  fill: { value: number };
};

function AnatomicalTooth({ progress }: { progress: number }) {
  const { scene } = useGLTF(TOOTH_MODEL);
  const materialUniforms = useRef<ShaderUniforms[]>([]);
  const { model, topY } = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    clone.position.sub(center);
    const scale = 2.65 / Math.max(size.x, size.y, size.z);
    clone.scale.setScalar(scale);
    const normalizedTop = (bounds.max.y - center.y) * scale;

    clone.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const sourceMaterials = Array.isArray(node.material) ? node.material : [node.material];
      node.material = sourceMaterials.map((source) => {
        const material = (source as THREE.MeshStandardMaterial).clone();
        material.onBeforeCompile = (shader) => {
          const decayUniform = { value: 0 };
          const fillUniform = { value: 0 };
          shader.uniforms.uDecay = decayUniform;
          shader.uniforms.uFill = fillUniform;
          materialUniforms.current.push({ decay: decayUniform, fill: fillUniform });

          shader.vertexShader = shader.vertexShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vToothWorld;\n")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvToothWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;\n");

          shader.fragmentShader = shader.fragmentShader
            .replace("#include <common>", "#include <common>\nuniform float uDecay;\nuniform float uFill;\nvarying vec3 vToothWorld;\n");

          const effect = [
            "float grooveA = abs(vToothWorld.x + 0.16 * sin(vToothWorld.z * 7.0));",
            "float grooveB = abs(vToothWorld.z - 0.12 * sin(vToothWorld.x * 8.0));",
            "float grooveMask = 1.0 - smoothstep(0.025, 0.16, min(grooveA, grooveB));",
            "float crownZone = smoothstep(0.10, 0.62, vToothWorld.y) * (1.0 - smoothstep(0.94, 1.18, vToothWorld.y));",
            "float stainTone = smoothstep(0.18, 0.72, sin(vToothWorld.x * 23.0 + vToothWorld.z * 17.0) * 0.5 + 0.5);",
            "float softStain = grooveMask * crownZone * uDecay;",
            "float cavityShape = (1.0 - smoothstep(0.10, 0.22, length(vToothWorld.xz - vec2(0.015, 0.02)))) * crownZone;",
            "vec3 stainColor = mix(vec3(0.78, 0.59, 0.20), vec3(0.40, 0.17, 0.055), stainTone);",
            "diffuseColor.rgb = mix(diffuseColor.rgb, stainColor, softStain * 0.82);",
            "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.14, 0.055), cavityShape * uDecay * (1.0 - uFill) * 0.96);",
            "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.91, 0.86, 0.75), cavityShape * uFill);",
          ].join("\n");
          shader.fragmentShader = shader.fragmentShader
            .replace("#include <color_fragment>", "#include <color_fragment>\n" + effect)
            .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.78, uDecay * 0.82);\n");
        };
        material.customProgramCacheKey = () => "tooth-lab-progression-shader-v2";
        material.needsUpdate = true;
        return material;
      });
    });
    return { model: clone, topY: normalizedTop };
  }, [scene]);

  useFrame(() => {
    const decay = THREE.MathUtils.smoothstep(progress, 0.2, 0.45);
    const fill = THREE.MathUtils.smoothstep(progress, 0.45, 0.7);
    for (const uniforms of materialUniforms.current) {
      uniforms.decay.value = decay;
      uniforms.fill.value = fill;
    }
  });

  const crownProgress = THREE.MathUtils.clamp((progress - 0.7) / 0.3, 0, 1);
  const crownLift = (1 - crownProgress) * 0.68;
  const crownProfile = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.48, 0.00),
    new THREE.Vector2(0.52, 0.08),
    new THREE.Vector2(0.49, 0.25),
    new THREE.Vector2(0.40, 0.39),
    new THREE.Vector2(0.24, 0.46),
    new THREE.Vector2(0.03, 0.48),
  ], 64), []);

  return (
    <group>
      <primitive object={model} />
      <mesh geometry={crownProfile} position={[0, topY - 0.34 + crownLift, 0]} scale={[1, 1, 0.88]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#eeeae1" roughness={0.2} metalness={0.015} clearcoat={0.9} clearcoatRoughness={0.16} transparent opacity={crownProgress} />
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
        <Suspense fallback={null}>
          <AnatomicalTooth progress={progress} />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.45} minDistance={3.2} maxDistance={6.5} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(TOOTH_MODEL);
