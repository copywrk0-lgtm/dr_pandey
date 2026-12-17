"use client";

import { Suspense, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { CONTACT } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

type Treatment = {
  id: string; title: string; hindi: string; description: string; glyph: string;
  stages: { label: string; detail: string }[];
};

const treatments: Treatment[] = [
  { id: "braces", title: "Teeth Braces", hindi: "दाँतों में ब्रेसेज़", description: "Fixed brackets and a wire apply carefully planned forces to guide tooth alignment over time.", glyph: "▤", stages: [{label:"Assessment",detail:"The dentist checks tooth position and bite, then plans whether braces are suitable."},{label:"Brackets & wire",detail:"Small brackets are attached to the teeth and connected with an orthodontic wire."},{label:"Adjustments",detail:"The wire and attachments are reviewed and adjusted during follow-up visits."}] },
  { id: "ulcers", title: "Mouth Ulcers", hindi: "मुँह के छाले", description: "A focused examination helps identify the cause of a sore and guide appropriate care.", glyph: "◉", stages: [{label:"Examination",detail:"The dentist checks the sore, its location and how long it has been present."},{label:"Cause review",detail:"Possible irritation, injury or other causes are considered before treatment is advised."},{label:"Care plan",detail:"Care is selected for the cause. Persistent or recurring ulcers need professional review."}] },
  { id: "implant", title: "Dental Implant", hindi: "डेंटल इम्प्लांट", description: "An implant is placed in the jaw as a support for a replacement tooth when clinically appropriate.", glyph: "⊥", stages: [{label:"Planning",detail:"Examination and imaging help assess bone, gum health and suitability."},{label:"Implant placement",detail:"A dental implant is placed in the jaw under an appropriate anaesthesia plan."},{label:"Restoration",detail:"After healing, an abutment and custom-made crown may be fitted."}] },
  { id: "aligners", title: "Aligners", hindi: "क्लियर अलाइनर्स", description: "A series of custom clear trays can move teeth in planned, gradual stages.", glyph: "⌢", stages: [{label:"Digital planning",detail:"The dentist assesses alignment and plans the intended tooth movements."},{label:"Custom trays",detail:"A series of clear aligners is made to fit the treatment plan."},{label:"Progress checks",detail:"Trays are changed as instructed and progress is reviewed by the dentist."}] },
  { id: "kids", title: "Kids Dentistry", hindi: "बच्चों की दंत चिकित्सा", description: "Age-appropriate dental care focuses on prevention, comfort and healthy development.", glyph: "☺", stages: [{label:"Gentle introduction",detail:"The child is introduced to the dental setting and the visit is explained simply."},{label:"Check-up",detail:"Teeth, gums and oral development are checked in an age-appropriate way."},{label:"Prevention",detail:"The dentist may discuss brushing, diet, fluoride or other preventive options."}] },
  { id: "laser", title: "Laser Dentistry", hindi: "लेज़र डेंटिस्ट्री", description: "Selected dental procedures may use laser devices when the dentist considers them suitable.", glyph: "✧", stages: [{label:"Assessment",detail:"The dentist decides whether a laser-assisted approach is appropriate for the specific concern."},{label:"Laser procedure",detail:"A dental laser is used for the selected soft-tissue or other indicated procedure."},{label:"Aftercare",detail:"The dentist explains healing expectations and any follow-up care."}] },
  { id: "root-canal", title: "Root Canal Treatment", hindi: "रूट कैनाल ट्रीटमेंट", description: "The inflamed or infected pulp is removed, the canal system is cleaned and the tooth is sealed.", glyph: "♧", stages: [{label:"Diagnosis",detail:"The tooth is examined and imaging may be used to assess the roots and surrounding area."},{label:"Cleaning the canals",detail:"The affected pulp is removed and the root canals are cleaned and shaped."},{label:"Sealing & restoration",detail:"The canals are filled and sealed; a suitable final restoration may be recommended."}] },
  { id: "crowns", title: "Dental Crowns", hindi: "डेंटल क्राउन", description: "A custom-made crown covers and protects a tooth that needs additional support.", glyph: "♜", stages: [{label:"Preparation",detail:"The tooth is assessed and shaped as needed to make room for the crown."},{label:"Impression or scan",detail:"A record of the prepared tooth is used to make a crown that fits."},{label:"Crown fitting",detail:"The crown is checked for fit and bite, then secured as planned."}] },
  { id: "fillings", title: "Dental Fillings", hindi: "दाँतों की फिलिंग", description: "Damaged tooth structure is removed where needed and the prepared area is restored with a filling.", glyph: "◆", stages: [{label:"Assessment",detail:"The dentist examines the tooth and determines whether a filling is suitable."},{label:"Preparation",detail:"Decay or damaged material is removed and the area is prepared."},{label:"Filling",detail:"Restorative material is placed, shaped and checked against the bite."}] },
  { id: "wisdom", title: "Wisdom Teeth Extraction", hindi: "अक्ल दाढ़ निकालना", description: "A wisdom tooth may be removed when its position or condition is causing a problem.", glyph: "✣", stages: [{label:"Imaging & planning",detail:"The tooth position and nearby structures are assessed before a decision is made."},{label:"Removal",detail:"The tooth is removed using an approach selected for its position and complexity."},{label:"Recovery",detail:"The dentist provides instructions for pain control, cleaning and follow-up."}] },
  { id: "dentures", title: "Dentures", hindi: "डेंचर", description: "Removable dentures replace missing teeth and are designed around the patient's mouth.", glyph: "▱", stages: [{label:"Measurements",detail:"The dentist records the shape of the mouth and discusses the type of denture needed."},{label:"Custom fabrication",detail:"The denture is made to fit the recorded shape and planned tooth arrangement."},{label:"Fit & review",detail:"Fit, comfort and function are checked, with adjustments when needed."}] },
  { id: "gums", title: "Advanced Gum Treatment", hindi: "मसूड़ों का उन्नत उपचार", description: "Gum care is tailored to the health of the supporting tissues around the teeth.", glyph: "✳", stages: [{label:"Gum assessment",detail:"The dentist checks gum health, inflammation and supporting tissues."},{label:"Deep cleaning",detail:"Professional cleaning below the gumline may be recommended where indicated."},{label:"Maintenance",detail:"A personalised cleaning and review schedule helps monitor gum health."}] },
];

function Tooth({ position = [0, 0, 0], scale = 1, color = "#f7f1e7" }: { position?: [number,number,number]; scale?: number; color?: string }) {
  const geometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.035,-0.95),new THREE.Vector2(0.11,-0.82),new THREE.Vector2(0.18,-0.48),
    new THREE.Vector2(0.25,-0.13),new THREE.Vector2(0.38,0.08),new THREE.Vector2(0.43,0.32),
    new THREE.Vector2(0.4,0.55),new THREE.Vector2(0.28,0.72),new THREE.Vector2(0.12,0.79),new THREE.Vector2(0,0.8)
  ],48), []);
  return <mesh geometry={geometry} position={position} scale={scale} castShadow receiveShadow><meshPhysicalMaterial color={color} roughness={0.24} clearcoat={0.75}/></mesh>;
}
function Gum({width=2.2}:{width?:number}) { return <mesh position={[0,-0.02,-0.34]} scale={[width/2,0.23,0.38]}><sphereGeometry args={[1,48,24]}/><meshStandardMaterial color="#d98f8e" roughness={0.65}/></mesh>; }
function Braces(){return <group>{[-.48,-.16,.16,.48].map((x,i)=><group key={i} position={[x,.25,.37]}><mesh><boxGeometry args={[.16,.17,.07]}/><meshStandardMaterial color="#aab7c1" metalness={.75} roughness={.25}/></mesh><mesh position={[0,0,.045]}><boxGeometry args={[.1,.09,.025]}/><meshStandardMaterial color="#dce4e8" metalness={.65}/></mesh></group>)}<mesh position={[0,.25,.4]}><torusGeometry args={[.58,.018,8,64]}/><meshStandardMaterial color="#9daab4" metalness={.85} roughness={.2}/></mesh></group>}
function Implant(){return <group position={[0,-.1,.12]}><mesh position={[0,-.48,0]}><cylinderGeometry args={[.13,.19,.82,32]}/><meshStandardMaterial color="#aab5bf" metalness={.92} roughness={.24}/></mesh>{Array.from({length:7},(_,i)=><mesh key={i} position={[0,-.78+i*.1,0]}><torusGeometry args={[.17-i*.006,.025,6,32]}/><meshStandardMaterial color="#d0d7de" metalness={.9}/></mesh>)}<mesh position={[0,.04,0]}><cylinderGeometry args={[.12,.12,.2,32]}/><meshStandardMaterial color="#b7c1c9" metalness={.9}/></mesh><Tooth position={[0,.54,0]} scale={.72}/></group>}
function SceneObject({id,stage}:{id:string;stage:number}){
  return <group>
    <Gum width={id==="dentures"?2.7:2.25}/>
    {id==="dentures" ? <group>{[-.72,-.36,0,.36,.72].map((x,i)=><Tooth key={i} position={[x,.05,0]} scale={.58}/>) }<mesh position={[0,-.28,.03]} scale={[.92,.13,.28]}><sphereGeometry args={[1,32,20]}/><meshStandardMaterial color="#d58a8c"/></mesh></group> :
    id==="kids" ? <group><Tooth position={[-.34,.02,0]} scale={.78}/><Tooth position={[.35,.02,0]} scale={.78} color="#fff9ed"/></group> :
    id==="wisdom" ? <group><Tooth position={[-.45,.05,0]} scale={.9}/><Tooth position={[.35,-.13,0]} scale={.78}/><group rotation={[0,0,-.75]}><Tooth position={[.78,-.1,.05]} scale={.72} color={stage===1?"#e9d8c4":"#f7f1e7"}/></group>{stage===1&&<mesh position={[.92,.56,.25]} rotation={[0,0,-.65]}><cylinderGeometry args={[.035,.035,.9,12]}/><meshStandardMaterial color="#9aa8b3" metalness={.8}/></mesh>}</group> :
    id==="implant" ? <Implant/> :
    <Tooth color={id==="ulcers"&&stage===1?"#fff0e7":"#f7f1e7"}/>}
    {id==="braces" && <Braces/>}
    {id==="aligners" && <mesh position={[0,.24,.02]} scale={[.53,.61,.48]}><sphereGeometry args={[1,40,28]}/><meshPhysicalMaterial color="#c5e8ed" transparent opacity={stage===1?.42:.2} roughness={.08} transmission={.25}/></mesh>}
    {id==="ulcers" && <mesh position={[.5,.08,.34]} scale={[.19,.12,.045]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#c96f70" roughness={.7}/></mesh>}
    {id==="laser" && <group position={[.7,.85,.42]} rotation={[0,0,-.5]}><mesh><cylinderGeometry args={[.09,.12,.9,24]}/><meshStandardMaterial color="#aab5bf" metalness={.8}/></mesh><mesh position={[0,-.55,0]}><cylinderGeometry args={[.012,.012,.6,12]}/><meshBasicMaterial color="#ed5c57" transparent opacity={stage===1?.95:.25}/></mesh></group>}
    {id==="root-canal" && <group>{stage>0&&<mesh position={[0,-.1,.22]}><cylinderGeometry args={[.065,.025,.95,20]}/><meshStandardMaterial color="#c56d66" roughness={.4}/></mesh>}<mesh position={[0,.05,.42]} scale={[.14,.19,.06]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color={stage===0?"#c96c66":"#e8cbb8"}/></mesh></group>}
    {id==="crowns" && stage>0&&<mesh position={[0,.39,.02]} scale={[.46,.42,.43]}><sphereGeometry args={[1,40,24]}/><meshPhysicalMaterial color="#d9d0bf" roughness={.18} clearcoat={.8}/></mesh>}
    {id==="fillings" && <mesh position={[.18,.53,.28]} scale={[.18,.1,.06]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color={stage>0?"#d8dce0":"#b86e58"} metalness={stage>0?.35:0} roughness={.25}/></mesh>}
    {id==="gums" && <group><mesh position={[0,.2,.18]} scale={[1.12,.15,.25]}><sphereGeometry args={[1,32,20]}/><meshStandardMaterial color={stage===1?"#c76d70":"#d98f8e"}/></mesh><mesh position={[-.6,.48,.5]} rotation={[0,0,-.15]}><cylinderGeometry args={[.018,.018,.62,12]}/><meshStandardMaterial color="#91a4b3" metalness={.4}/></mesh></group>}
    {id==="extractions" && stage===1 && <group position={[.7,.8,.3]} rotation={[0,0,-.4]}><mesh><capsuleGeometry args={[.055,.8,5,12]}/><meshStandardMaterial color="#9daab5" metalness={.85}/></mesh></group>}
  </group>;
}
function TreatmentCanvas({id,stage}:{id:string;stage:number}){
 return <Canvas camera={{position:[0,.3,4.2],fov:38}} dpr={[1,1.5]} gl={{alpha:true,antialias:true,powerPreference:"low-power"}}>
  <color attach="background" args={["#f1f6f8"]}/><ambientLight intensity={1.1}/><directionalLight position={[3,4,5]} intensity={2.1} castShadow/><pointLight position={[-3,1,2]} intensity={.65}/>
  <Suspense fallback={null}><Environment preset="studio"/><SceneObject id={id} stage={stage}/><ContactShadows position={[0,-1.15,0]} opacity={.2} scale={4} blur={2.4}/></Suspense>
  <OrbitControls enablePan={false} minDistance={3.2} maxDistance={6} minPolarAngle={Math.PI/3.3} maxPolarAngle={Math.PI/1.8}/>
 </Canvas>;
}

export default function TreatmentIndex(){
 const {language}=useLanguage();
 const [selected,setSelected]=useState<Treatment|null>(null);
 const [stage,setStage]=useState(0);
 const active=selected;
 const close=()=>{setSelected(null);setStage(0);};
 return <section id="treatments" className="treatment-index">
  <div className="treatment-index-head">
   <div><p className="treatment-kicker">CARE / 01—12</p><h2>{language==="hi"?"उपचार और देखभाल":"Treatments at Dr. Pandey’s"}</h2></div>
   <p>{language==="hi"?"हर उपचार को सरल 3D दृश्य में देखें। किसी भी कार्ड को चुनें और प्रक्रिया के चरण जानें।":"Explore the treatments. Select any card to open its interactive 3D explainer and see the main stages of care."}</p>
  </div>
  <div className="treatment-card-grid">
   {treatments.map((t,index)=><button type="button" className="treatment-tile" key={t.id} onClick={()=>{setSelected(t);setStage(0);}}>
    <span className="treatment-tile-art"><span className="treatment-glyph" aria-hidden="true">{t.glyph}</span><span className="treatment-tile-index">{String(index+1).padStart(2,"0")}</span><span className="treatment-tile-open">↗</span></span>
    <span className="treatment-tile-title">{language==="hi"?t.hindi:t.title}</span>
   </button>)}
  </div>
  <p className="treatment-disclaimer">3D visuals are simplified educational illustrations. The actual procedure, suitability and sequence vary by individual clinical assessment.</p>
  {active&&<div className="treatment-modal-backdrop" role="presentation" onMouseDown={(e)=>{if(e.target===e.currentTarget)close();}}>
   <section className="treatment-modal" role="dialog" aria-modal="true" aria-labelledby="treatment-modal-title">
    <div className="treatment-modal-top"><span>PROCEDURE STUDY / {String(treatments.findIndex(t=>t.id===active.id)+1).padStart(2,"0")}</span><button type="button" className="treatment-modal-close" onClick={close} aria-label="Close treatment explainer">×</button></div>
    <div className="treatment-modal-body">
     <div className="treatment-model-wrap"><TreatmentCanvas id={active.id} stage={stage}/><span className="treatment-model-hint">DRAG TO ROTATE · SCROLL TO ZOOM</span></div>
     <div className="treatment-explainer"><p className="treatment-kicker">HOW IT WORKS</p><h3 id="treatment-modal-title">{language==="hi"?active.hindi:active.title}</h3><p className="treatment-modal-description">{active.description}</p>
      <div className="treatment-steps">{active.stages.map((s,i)=><button key={s.label} type="button" className={stage===i?"treatment-step is-active":"treatment-step"} onClick={()=>setStage(i)}><span>{String(i+1).padStart(2,"0")}</span><span><strong>{s.label}</strong><small>{s.detail}</small></span><i>{stage===i?"●":"○"}</i></button>)}</div>
      <a className="treatment-enquire" href={CONTACT.whatsapp+"?text="+encodeURIComponent("Hello, I would like to enquire about "+active.title+" at Dr. Pandey's Dental Hospital.")} target="_blank" rel="noreferrer">ENQUIRE ABOUT THIS TREATMENT <span>↗</span></a>
     </div>
    </div>
    <p className="treatment-modal-note">Illustrative model only—not a diagnostic tool or a representation of guaranteed clinical results.</p>
   </section>
  </div>}
 </section>;
}
