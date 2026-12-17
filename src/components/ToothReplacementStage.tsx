"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

let stageProgress = 0;
let stageActive = false;
export function setToothStageProgress(progress: number, active: boolean) {
  stageProgress = THREE.MathUtils.clamp(progress, 0, 1);
  stageActive = active;
}
export function isToothStageShowing() { return stageActive && stageProgress < 0.995; }
export function getToothStageProgress() { return stageProgress; }
export function isToothStageActive() { return stageActive; }

function makeToothMaterial() {
  const material = new THREE.MeshPhysicalMaterial({
    color: "#f5f2e9", roughness: 0.12, metalness: 0, clearcoat: 1,
    clearcoatRoughness: 0.06, transparent: true
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDecay = { value: 0 };
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      "#include <common>\nvarying vec3 vToothLocal; uniform float uDecay;"
    ).replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nvToothLocal = position;\nfloat cavityDent = smoothstep(0.48, 0.9, uDecay) * exp(-dot(position.xz, position.xz) * 18.0) * step(0.35, position.y);\ntransformed.y -= cavityDent * 0.045;"
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `#include <common>
varying vec3 vToothLocal;
uniform float uDecay;
float toothHash(vec3 p){p=fract(p*0.3183099+vec3(.1,.2,.3));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float toothNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(toothHash(i),toothHash(i+vec3(1,0,0)),f.x),mix(toothHash(i+vec3(0,1,0)),toothHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(toothHash(i+vec3(0,0,1)),toothHash(i+vec3(1,0,1)),f.x),mix(toothHash(i+vec3(0,1,1)),toothHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`
    ).replace(
      "#include <color_fragment>",
      `#include <color_fragment>
float grooveMask = exp(-abs(vToothLocal.x*vToothLocal.z)*32.0) * smoothstep(0.15,0.75,vToothLocal.y);
float noiseMask = toothNoise(vToothLocal*5.2 + vec3(2.0,0.0,1.0));
float decayMask = smoothstep(0.12,0.82,uDecay) * smoothstep(0.2,0.82,grooveMask*0.78 + noiseMask*0.42);
vec3 enamel = vec3(0.96,0.94,0.88);
vec3 yellow = vec3(0.72,0.56,0.28);
vec3 brown = vec3(0.28,0.12,0.055);
vec3 cavity = vec3(0.035,0.025,0.022);
vec3 decayColor = mix(enamel,yellow,smoothstep(0.0,0.42,decayMask));
decayColor = mix(decayColor,brown,smoothstep(0.38,0.78,decayMask));
decayColor = mix(decayColor,cavity,smoothstep(0.72,1.0,decayMask));
diffuseColor.rgb = mix(diffuseColor.rgb,decayColor,decayMask);
`
    ).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor,0.88,decayMask);");
    material.userData.uDecay = shader.uniforms.uDecay;
  };
  material.customProgramCacheKey = () => "tooth-decay-shader-v1";
  return material;
}

function ToothModel() {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(makeToothMaterial, []);
  const geometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0, -0.72), new THREE.Vector2(0.28, -0.7),
    new THREE.Vector2(0.42, -0.52), new THREE.Vector2(0.49, -0.2),
    new THREE.Vector2(0.55, 0.16), new THREE.Vector2(0.51, 0.43),
    new THREE.Vector2(0.39, 0.63), new THREE.Vector2(0.2, 0.73),
    new THREE.Vector2(0, 0.76)
  ], 64), []);
  const cusps = useMemo(() => [[-.22,.61,-.2],[.22,.61,-.2],[-.22,.61,.2],[.22,.61,.2]] as const, []);
  useFrame(() => {
    if (!group.current) return;
    const p = stageProgress;
    const decay = THREE.MathUtils.clamp((p - 0.25) / 0.25, 0, 1);
    const dissolve = THREE.MathUtils.clamp((p - 0.5) / 0.15, 0, 1);
    group.current.rotation.y = p * 0.5;
    group.current.position.y = dissolve * 0.9;
    group.current.scale.setScalar(1 - dissolve * 0.22);
    group.current.visible = stageActive && p < 0.66;
    group.current.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const m = obj.material as THREE.MeshPhysicalMaterial & { userData: { uDecay?: { value: number } } };
        if (m.userData?.uDecay) m.userData.uDecay.value = decay;
        m.opacity = 1 - dissolve;
      }
    });
  });
  return <group ref={group} position={[1.1, 0, 0]}>
    <mesh geometry={geometry} material={material} castShadow receiveShadow />
    {cusps.map(([x,y,z],i)=><mesh key={i} position={[x,y,z]} scale={[.2,.13,.2]} material={material} castShadow receiveShadow><sphereGeometry args={[1,24,16]}/></mesh>)}
  </group>;
}

function ImplantAssembly() {
  const screw = useRef<THREE.Group>(null);
  const abutment = useRef<THREE.Group>(null);
  const crown = useRef<THREE.Group>(null);
  const crownGlow = useRef<THREE.PointLight>(null);
  const screwGeometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0,-2.05),new THREE.Vector2(.055,-2.035),new THREE.Vector2(.105,-1.99),
    new THREE.Vector2(.16,-1.91),new THREE.Vector2(.205,-1.78),new THREE.Vector2(.255,-1.55),
    new THREE.Vector2(.305,-1.22),new THREE.Vector2(.35,-.82),new THREE.Vector2(.385,-.38),
    new THREE.Vector2(.4,.08),new THREE.Vector2(.39,.2),new THREE.Vector2(0,.2)
  ],96),[]);
  const ceramic = useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#f3eee4",roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.05}),[]);
  const crownGeometry = useMemo(()=>new THREE.LatheGeometry([
    new THREE.Vector2(0,.56),new THREE.Vector2(.24,.56),new THREE.Vector2(.34,.62),new THREE.Vector2(.43,.76),
    new THREE.Vector2(.49,.96),new THREE.Vector2(.52,1.17),new THREE.Vector2(.5,1.32),new THREE.Vector2(.45,1.45),
    new THREE.Vector2(.38,1.53),new THREE.Vector2(0,1.53)
  ],64),[]);
  const titanium = useMemo(()=>new THREE.MeshPhysicalMaterial({color:"#aeb9c5",metalness:1,roughness:.3}),[]);
  useFrame(() => {
    if (!screw.current || !abutment.current || !crown.current) return;
    const p=stageProgress;
    const screwIn=THREE.MathUtils.smoothstep(p,.6,.8);
    const seat=THREE.MathUtils.smoothstep(p,.75,.84);
    const crownIn=THREE.MathUtils.smoothstep(p,.82,.9);
    const visible=stageActive && p>=.59;
    screw.current.visible=visible;
    screw.current.position.y=1.45-(1.45*screwIn);
    abutment.current.visible=visible && p>=.75;
    abutment.current.scale.y=seat;
    crown.current.visible=visible && p>=.82;
    crown.current.position.y=1.5*(1-crownIn);
    const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
    const pulse = !mobile && p>.9 && p<1 ? Math.pow(Math.sin((p-.9)*Math.PI*10),2) : 0;
    if(crownGlow.current)crownGlow.current.intensity=pulse*1.4;
    crown.current.scale.set(.92,1,.92);
  });
  return <group position={[1.1,-.05,0]}><pointLight ref={crownGlow} color="#fff2d8" intensity={0} distance={2.4} decay={2} position={[0,2.1,.35]}/>
    <group ref={screw} visible={false}><mesh geometry={screwGeometry} material={titanium} castShadow receiveShadow /></group>
    <group ref={abutment} visible={false} position={[0,.39,0]}><mesh castShadow><cylinderGeometry args={[.22,.25,.38,48]}/><meshPhysicalMaterial color="#bdc6ce" metalness={1} roughness={.28}/></mesh><mesh position={[0,.18,0]}><cylinderGeometry args={[.28,.28,.055,48]}/><primitive object={titanium}/></mesh></group>
    <group ref={crown} visible={false} position={[0,0,0]}><group scale={[.92,1,.92]}><mesh geometry={crownGeometry} material={ceramic} castShadow receiveShadow />{[[-.19,1.59,-.19],[.19,1.59,-.19],[-.19,1.59,.19],[.19,1.59,.19]].map(([x,y,z],i)=><mesh key={i} position={[x,y,z]} scale={[.17,.13,.17]} material={ceramic} castShadow receiveShadow><sphereGeometry args={[1,32,20]}/></mesh>)}</group></group>
  </group>;
}

export default function ToothReplacementStage() {
  const root=useRef<THREE.Group>(null);
  useFrame(()=>{if(root.current)root.current.visible=stageActive && stageProgress<.995;});
  return <group ref={root}><ToothModel/><ImplantAssembly/></group>;
}
