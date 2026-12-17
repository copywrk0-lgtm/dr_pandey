"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, useGLTF } from "@react-three/drei";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import ToothReplacementStage, { getToothStageProgress, isToothStageActive, setToothStageProgress } from "@/components/ToothReplacementStage";

function createThreadMaps() {
  const width = 256, height = 1024;
  const heightCanvas = document.createElement("canvas");
  heightCanvas.width = width; heightCanvas.height = height;
  const hctx = heightCanvas.getContext("2d");
  if (!hctx) throw new Error("Canvas texture context unavailable");
  const image = hctx.createImageData(width, height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const phase = ((y / height * 22) + (x / width * Math.tan(THREE.MathUtils.degToRad(25)) * 22) + 1) % 1;
    const edge = Math.min(phase, 1 - phase);
    const value = edge < 0.22 ? 224 : 112;
    const p = (y * width + x) * 4;
    image.data[p] = value; image.data[p + 1] = value; image.data[p + 2] = value; image.data[p + 3] = 255;
  }
  hctx.putImageData(image, 0, 0);
  const bump = new THREE.CanvasTexture(heightCanvas);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(1, 1); bump.colorSpace = THREE.NoColorSpace; bump.needsUpdate = true;
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = width; normalCanvas.height = height;
  const nctx = normalCanvas.getContext("2d");
  if (!nctx) throw new Error("Normal texture context unavailable");
  const normalImage = nctx.createImageData(width, height);
  const sample = (x: number, y: number) => image.data[(((y + height) % height) * width + ((x + width) % width)) * 4] / 255;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const nx = -(sample(x + 1, y) - sample(x - 1, y)) * 3.2;
    const ny = -(sample(x, y + 1) - sample(x, y - 1)) * 3.2;
    const nz = 1, length = Math.sqrt(nx * nx + ny * ny + nz * nz);
    const p = (y * width + x) * 4;
    normalImage.data[p] = (nx / length * .5 + .5) * 255;
    normalImage.data[p + 1] = (ny / length * .5 + .5) * 255;
    normalImage.data[p + 2] = (nz / length * .5 + .5) * 255;
    normalImage.data[p + 3] = 255;
  }
  nctx.putImageData(normalImage, 0, 0);
  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  normal.repeat.set(1, 1); normal.colorSpace = THREE.NoColorSpace; normal.needsUpdate = true;
  return { bump, normal };
}

function ProceduralImplant() {
  const screwGeometry = useMemo(() => {
    // A smooth, tapered titanium core with a rounded self-tapping point.
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0, -2.05),
      new THREE.Vector2(0.055, -2.035),
      new THREE.Vector2(0.105, -1.99),
      new THREE.Vector2(0.16, -1.91),
      new THREE.Vector2(0.205, -1.78),
      new THREE.Vector2(0.255, -1.55),
      new THREE.Vector2(0.305, -1.22),
      new THREE.Vector2(0.35, -0.82),
      new THREE.Vector2(0.385, -0.38),
      new THREE.Vector2(0.4, 0.08),
      new THREE.Vector2(0.39, 0.2),
      new THREE.Vector2(0, 0.2)
    ];
    return new THREE.LatheGeometry(profile, 96);
  }, []);

  const threadMaps = useMemo(createThreadMaps, []);

  const crownCeramic = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#f3eee4",
    roughness: 0.1,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.05
  }), []);

  const titanium = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#aeb9c5", metalness: 1, roughness: 0.3,
    bumpMap: threadMaps.bump, bumpScale: 1.2,
    normalMap: threadMaps.normal, normalScale: new THREE.Vector2(1.2, 1.2)
  }), [threadMaps]);

  const crownBase = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0, 0.56),
    new THREE.Vector2(0.24, 0.56),
    new THREE.Vector2(0.34, 0.62),
    new THREE.Vector2(0.43, 0.76),
    new THREE.Vector2(0.49, 0.96),
    new THREE.Vector2(0.52, 1.17),
    new THREE.Vector2(0.5, 1.32),
    new THREE.Vector2(0.45, 1.45),
    new THREE.Vector2(0.38, 1.53),
    new THREE.Vector2(0, 1.53)
  ], 64), []);

  return <group>
    {/* Screw: tapered titanium fixture with diagonal canvas thread relief. */}
    <mesh geometry={screwGeometry} material={titanium} castShadow receiveShadow />

    {/* Abutment: short machined collar between fixture and crown. */}
    <mesh position={[0, 0.39, 0]} castShadow>
      <cylinderGeometry args={[0.22, 0.25, 0.38, 48]} />
      <meshPhysicalMaterial color="#bdc6ce" metalness={1} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.57, 0]}>
      <cylinderGeometry args={[0.28, 0.28, 0.055, 48]} />
      <meshPhysicalMaterial color="#aeb9c5" metalness={1} roughness={0.3} />
    </mesh>

    {/* Crown: narrower ceramic body with four low cusps and a shallow central groove. */}
    <group scale={[0.92, 1, 0.92]}>
      <mesh geometry={crownBase} material={crownCeramic} castShadow receiveShadow />
      {[
        [-0.19, 1.59, -0.19],
        [0.19, 1.59, -0.19],
        [-0.19, 1.59, 0.19],
        [0.19, 1.59, 0.19]
      ].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]} scale={[0.17, 0.13, 0.17]} material={crownCeramic} castShadow receiveShadow>
          <sphereGeometry args={[1, 32, 20]} />
        </mesh>
      ))}
    </group>
  </group>;
}
function LoadedImplant(){const gltf=useGLTF("/models/implant.glb");const threadMaps=useMemo(createThreadMaps,[]);const clone=useMemo(()=>{const root=gltf.scene.clone(true);root.traverse((node)=>{if(!(node instanceof THREE.Mesh))return;const source=Array.isArray(node.material)?node.material[0]:node.material;const name=(node.name+" "+source.name).toLowerCase();if(/screw|fixture|implant.?body|thread/.test(name)||("metalness" in source && Number(source.metalness)>.5)){const material=source.clone() as THREE.MeshPhysicalMaterial;material.color.set("#aeb9c5");material.metalness=1;material.bumpMap=threadMaps.bump;material.bumpScale=1.2;material.normalMap=threadMaps.normal;material.normalScale.set(1.2,1.2);material.needsUpdate=true;node.material=material;}});return root;},[gltf.scene,threadMaps]);return <primitive object={clone} scale={1.2}/>;}
class ModelBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<ProceduralImplant/>:this.props.children;}}
function ImplantRig({rigRef,reduced,mobile}:{rigRef:React.RefObject<THREE.Group|null>;reduced:boolean;mobile:boolean}){
  const inner=useRef<THREE.Group>(null);
  const orbit=useRef<THREE.Group>(null);
  useFrame((state,delta)=>{
    if(orbit.current&&!reduced)orbit.current.rotation.y+=delta*0.075;
    if(rigRef.current){
      const fade=isToothStageActive()?THREE.MathUtils.clamp((getToothStageProgress()-.9)/.1,0,1):1;
      rigRef.current.traverse((node)=>{
        if(!(node instanceof THREE.Mesh))return;
        const materials=Array.isArray(node.material)?node.material:[node.material];
        materials.forEach((material)=>{
          if(material.userData.baseOpacity===undefined)material.userData.baseOpacity=material.opacity;
          material.transparent=true;
          material.opacity=material.userData.baseOpacity*fade;
        });
      });
    }
    if(!inner.current)return;
    inner.current.position.y=reduced?0:Math.sin(state.clock.elapsedTime*.65)*.025;
    if(reduced)return;
    inner.current.rotation.x+=(state.pointer.y*.045-inner.current.rotation.x)*Math.min(1,delta*1.2);
    inner.current.rotation.z+=(-state.pointer.x*.055-inner.current.rotation.z)*Math.min(1,delta*1.2);
  });
  return <group ref={rigRef} scale={mobile?0.52:0.78}>
    <group ref={inner}>
      <ModelBoundary><Suspense fallback={<ProceduralImplant/>}><LoadedImplant/></Suspense></ModelBoundary>
      <group ref={orbit} rotation={[THREE.MathUtils.degToRad(70),0,0]}>
        <mesh scale={[1.35,0.62,1]}>
          <torusGeometry args={[1.08,.006,8,160]}/>
          <meshBasicMaterial color="#9eacbb" transparent opacity={.45} depthWrite={false}/>
        </mesh>
      </group>
    </group>
  </group>;
}
export default function ImplantExperience(){
  const rig=useRef<THREE.Group|null>(null);const [reduced,setReduced]=useState(false);const [loading,setLoading]=useState(true);const [mobile,setMobile]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");const mobileMedia=window.matchMedia("(max-width: 767px)");setMobile(mobileMedia.matches);setReduced(media.matches);
    const change=()=>setReduced(media.matches);const mobileChange=()=>setMobile(mobileMedia.matches);media.addEventListener("change",change);mobileMedia.addEventListener("change",mobileChange);
    const loader=window.setTimeout(()=>setLoading(false),850);
    gsap.registerPlugin(ScrollTrigger);
    const lenis=media.matches?null:new Lenis({duration:1.05,smoothWheel:true,anchors:true});
    lenis?.on("scroll",ScrollTrigger.update);
    const tick=(time:number)=>lenis?.raf(time*1000);if(lenis){gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);}
    let ctx:gsap.Context|undefined;
    const setup=()=>{
      ctx=gsap.context(()=>{
        if(!media.matches&&rig.current){
          const scenes:[string,number,number,number,number,number,number,number][]=[
            ["#partner",2.25,0,0,.15,1.25,-.25,.78],["#numbers",2.15,0,0,.4,2.3,.15,.624],
            ["#quality",0,0,0,0,Math.PI*2,0,.78],["#services",3.25,-.1,0,.25,Math.PI*2+.7,-.3,.624],
            ["#portraits",1.9,.05,0,.4,Math.PI*3,.25,.624],["#contact",0,-.4,0,0,Math.PI*4,0,.52]
          ];
          scenes.forEach(([trigger,x,y,z,rx,ry,rz,scale])=>{const timeline=gsap.timeline({scrollTrigger:{trigger,start:"top bottom",end:"top top",scrub:1}});timeline.to(rig.current!.position,{x,y,z,duration:1,ease:"none"},0).to(rig.current!.rotation,{x:rx,y:ry,z:rz,duration:1,ease:"none"},0).to(rig.current!.scale,{x:scale*(mobile?.67:1),y:scale*(mobile?.67:1),z:scale*(mobile?.67:1),duration:1,ease:"none"},0);});
        }
        if(!media.matches)gsap.fromTo(".hero-word",{yPercent:115,opacity:0},{yPercent:0,opacity:1,duration:.9,stagger:.12,ease:"power4.out",delay:.25});
        const toothSection=document.querySelector<HTMLElement>("#tooth-replacement");
        if(toothSection){
          const captions=Array.from(toothSection.querySelectorAll<HTMLElement>(".tooth-caption"));
          const progressFill=toothSection.querySelector<HTMLElement>(".tooth-progress-track i");
          const debugReadout=toothSection.querySelector<HTMLElement>("[data-tooth-debug]");
          const syncToothStage=(progress:number,active:boolean)=>{
            const p=THREE.MathUtils.clamp(progress,0,1);
            setToothStageProgress(p,active);
            const stage=Math.min(3,Math.floor(p*4));
            toothSection.dataset.stage=String(stage);
            toothSection.style.setProperty("--stage-progress",String(p));
            captions.forEach((caption,index)=>caption.classList.toggle("is-active",index===stage));
            if(progressFill)progressFill.style.transform="scaleY("+p+")";
            if(debugReadout)debugReadout.textContent=p.toFixed(2);
          };
          ScrollTrigger.create({
            trigger:"#tooth-replacement",
            start:"top top",
            end:"+=400%",
            pin:true,
            scrub:0.6,
            onToggle:(self)=>syncToothStage(self.progress,self.isActive),
            onUpdate:(self)=>syncToothStage(self.progress,self.isActive)
          });
        }
        const track=document.querySelector<HTMLElement>(".partner-track"),partner=document.querySelector<HTMLElement>("#partner");
        if(track&&partner&&!window.matchMedia("(max-width:767px)").matches&&!media.matches){
          const distance=()=>Math.max(0,track.scrollWidth-window.innerWidth+window.innerWidth*.16);
          gsap.to(track,{x:()=>-distance(),ease:"none",scrollTrigger:{trigger:partner,start:"top top",end:()=>"+="+distance(),pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:(self)=>{const active=Math.min(4,Math.floor(self.progress*5));track.querySelectorAll<HTMLElement>(".partner-card").forEach((card,index)=>card.classList.toggle("is-active",index===active));}}});
        }
        document.querySelectorAll<HTMLElement>("[data-counter]").forEach(el=>{const target=Number(el.dataset.counter||0),obj={value:0};gsap.to(obj,{value:target,duration:1.5,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 85%",once:true},onUpdate:()=>{el.textContent=String(Math.round(obj.value)).padStart(2,"0");}});});
        if(!media.matches){gsap.fromTo(".portrait-card",{y:90},{y:0,stagger:.12,ease:"none",scrollTrigger:{trigger:"#portraits",start:"top 75%",end:"center center",scrub:1}});gsap.fromTo(".quality-word",{y:45,opacity:.2},{y:0,opacity:1,stagger:.18,ease:"none",scrollTrigger:{trigger:"#quality",start:"top 70%",end:"center center",scrub:1}});}
      });
      ScrollTrigger.refresh();
    };
    const raf=requestAnimationFrame(setup);
    return ()=>{cancelAnimationFrame(raf);window.clearTimeout(loader);media.removeEventListener("change",change);mobileMedia.removeEventListener("change",mobileChange);ctx?.revert();if(lenis){gsap.ticker.remove(tick);lenis.destroy();}ScrollTrigger.getAll().forEach(t=>t.kill());};
  },[]);
  return <>
    <div className="implant-loader" data-hidden={!loading}><span className="loader-mark">DP</span><span>DR. PANDEY&apos;S DENTAL HOSPITAL</span></div>
    <div className="implant-canvas" aria-hidden="true"><Canvas dpr={mobile?1.5:[1,1.5]} camera={{position:[0,0,8],fov:34}} gl={{alpha:true,antialias:true,powerPreference:"high-performance"}} onCreated={({gl})=>gl.setClearColor(0x000000,0)}>
      <ambientLight intensity={.65}/><directionalLight position={[4,6,5]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/><spotLight position={[-4,2,4]} intensity={1.1} angle={.55} penumbra={1}/>
      <Suspense fallback={null}><Environment preset="studio"/><ImplantRig rigRef={rig} reduced={reduced} mobile={mobile}/><ToothReplacementStage/><ContactShadows position={[0,-1.35,0]} opacity={.2} scale={5} blur={2.8} far={4}/></Suspense>
    </Canvas></div>
  </>;
}