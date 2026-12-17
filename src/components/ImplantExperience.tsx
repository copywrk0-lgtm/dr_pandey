"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, useGLTF } from "@react-three/drei";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

function ProceduralImplant() {
  const screw = useMemo(() => {
    const points: THREE.Vector2[] = [new THREE.Vector2(.2,-1.5),new THREE.Vector2(.32,-1.45)];
    for(let i=0;i<16;i++){const y=-1.4+i*.17;points.push(new THREE.Vector2(i%2===0?.43:.34,y),new THREE.Vector2(i%2===0?.43:.34,y+.06));}
    points.push(new THREE.Vector2(.3,1.35),new THREE.Vector2(.22,1.48),new THREE.Vector2(0,1.48));
    return new THREE.LatheGeometry(points,64);
  },[]);
  const crown = useMemo(()=>new THREE.LatheGeometry([new THREE.Vector2(0,1.55),new THREE.Vector2(.23,1.55),new THREE.Vector2(.34,1.68),new THREE.Vector2(.43,1.92),new THREE.Vector2(.48,2.22),new THREE.Vector2(.4,2.52),new THREE.Vector2(.27,2.72),new THREE.Vector2(.12,2.82),new THREE.Vector2(0,2.84)],64),[]);
  return <group>
    <mesh geometry={screw} castShadow><meshPhysicalMaterial color="#aeb9c5" metalness={1} roughness={.25}/></mesh>
    <mesh position={[0,1.5,0]}><cylinderGeometry args={[.25,.28,.16,48]}/><meshPhysicalMaterial color="#c5cbd2" metalness={1} roughness={.2}/></mesh>
    <mesh geometry={crown} castShadow><meshPhysicalMaterial color="#f5f6f7" roughness={.2} clearcoat={1} clearcoatRoughness={.08}/></mesh>
  </group>;
}
function LoadedImplant(){const gltf=useGLTF("/models/implant.glb");const clone=useMemo(()=>gltf.scene.clone(true),[gltf.scene]);return <primitive object={clone} scale={1.2}/>;}
class ModelBoundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<ProceduralImplant/>:this.props.children;}}
function ImplantRig({rigRef,reduced}:{rigRef:React.RefObject<THREE.Group|null>;reduced:boolean}){
  const inner=useRef<THREE.Group>(null);
  useFrame((state,delta)=>{if(!inner.current)return;inner.current.position.y=reduced?0:Math.sin(state.clock.elapsedTime*.65)*.045;if(reduced)return;inner.current.rotation.x+=(state.pointer.y*.1-inner.current.rotation.x)*Math.min(1,delta*1.5);inner.current.rotation.z+=(-state.pointer.x*.12-inner.current.rotation.z)*Math.min(1,delta*1.5);});
  return <group ref={rigRef}><group ref={inner}>
    <ModelBoundary><Suspense fallback={<ProceduralImplant/>}><LoadedImplant/></Suspense></ModelBoundary>
    <mesh rotation={[Math.PI/2,0,0]} position={[0,.2,0]} scale={[1.35,.62,1]}><torusGeometry args={[1.08,.006,8,128]}/><meshBasicMaterial color="#a7b4c3" transparent opacity={.55}/></mesh>
  </group></group>;
}
export default function ImplantExperience(){
  const rig=useRef<THREE.Group|null>(null);const [reduced,setReduced]=useState(false);const [loading,setLoading]=useState(true);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");setReduced(media.matches);
    const change=()=>setReduced(media.matches);media.addEventListener("change",change);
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
            ["#partner",-2,0,0,.15,1.25,-.25,.78],["#numbers",2.1,0,0,.4,2.3,.15,.68],
            ["#quality",0,0,0,0,Math.PI*2,0,1.02],["#services",-2.2,-.1,0,.25,Math.PI*2+.7,-.3,.72],
            ["#portraits",1.9,.05,0,.4,Math.PI*3,.25,.68],["#contact",0,-.4,0,0,Math.PI*4,0,.52]
          ];
          scenes.forEach(([trigger,x,y,z,rx,ry,rz,scale])=>{const timeline=gsap.timeline({scrollTrigger:{trigger,start:"top bottom",end:"top top",scrub:1}});timeline.to(rig.current!.position,{x,y,z,duration:1,ease:"none"},0).to(rig.current!.rotation,{x:rx,y:ry,z:rz,duration:1,ease:"none"},0).to(rig.current!.scale,{x:scale,y:scale,z:scale,duration:1,ease:"none"},0);});
        }
        if(!media.matches)gsap.fromTo(".hero-word",{yPercent:115,opacity:0},{yPercent:0,opacity:1,duration:.9,stagger:.12,ease:"power4.out",delay:.25});
        const track=document.querySelector<HTMLElement>(".partner-track"),partner=document.querySelector<HTMLElement>("#partner");
        if(track&&partner&&!window.matchMedia("(max-width:760px)").matches&&!media.matches){
          const distance=()=>Math.max(0,track.scrollWidth-window.innerWidth+window.innerWidth*.16);
          gsap.to(track,{x:()=>-distance(),ease:"none",scrollTrigger:{trigger:partner,start:"top top",end:()=>"+="+distance(),pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:(self)=>{const active=Math.min(4,Math.floor(self.progress*5));track.querySelectorAll<HTMLElement>(".partner-card").forEach((card,index)=>card.classList.toggle("is-active",index===active));}}});
        }
        document.querySelectorAll<HTMLElement>("[data-counter]").forEach(el=>{const target=Number(el.dataset.counter||0),obj={value:0};gsap.to(obj,{value:target,duration:1.5,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 85%",once:true},onUpdate:()=>{el.textContent=String(Math.round(obj.value)).padStart(2,"0");}});});
        if(!media.matches){gsap.fromTo(".portrait-card",{y:90},{y:0,stagger:.12,ease:"none",scrollTrigger:{trigger:"#portraits",start:"top 75%",end:"center center",scrub:1}});gsap.fromTo(".quality-word",{y:45,opacity:.2},{y:0,opacity:1,stagger:.18,ease:"none",scrollTrigger:{trigger:"#quality",start:"top 70%",end:"center center",scrub:1}});}
      });
      ScrollTrigger.refresh();
    };
    const raf=requestAnimationFrame(setup);
    return ()=>{cancelAnimationFrame(raf);window.clearTimeout(loader);media.removeEventListener("change",change);ctx?.revert();if(lenis){gsap.ticker.remove(tick);lenis.destroy();}ScrollTrigger.getAll().forEach(t=>t.kill());};
  },[]);
  return <>
    <div className="implant-loader" data-hidden={!loading}><span className="loader-mark">DP</span><span>DR. PANDEY&apos;S DENTAL HOSPITAL</span></div>
    <div className="implant-canvas" aria-hidden="true"><Canvas dpr={[1,1.5]} camera={{position:[0,0,8],fov:34}} gl={{alpha:true,antialias:true,powerPreference:"high-performance"}} onCreated={({gl})=>gl.setClearColor(0x000000,0)}>
      <ambientLight intensity={.65}/><directionalLight position={[4,6,5]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/><spotLight position={[-4,2,4]} intensity={1.1} angle={.55} penumbra={1}/>
      <Suspense fallback={null}><Environment preset="studio"/><ImplantRig rigRef={rig} reduced={reduced}/><ContactShadows position={[0,-2.2,0]} opacity={.2} scale={5} blur={2.8} far={4}/></Suspense>
    </Canvas></div>
  </>;
}