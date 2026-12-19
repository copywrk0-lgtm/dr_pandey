"use client";

import { createElement, useEffect, useState, type CSSProperties } from "react";
import { CONTACT } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

type Stage = { label: string; detail: string };
type Treatment = {
  id: string; title: string; hindi: string; description: string; model: string;
  modelName: string; source: string; orbit: string; stages: Stage[];
};

const treatments: Treatment[] = [
  { id:"braces",title:"Teeth Braces",hindi:"दाँतों में ब्रेसेज़",description:"Brackets and an archwire apply carefully planned forces to guide tooth alignment over time.",model:"https://cdn.mint.gg/owned-artifacts/e431e0d297a25e109e18dc0a077ff2461923ca941cbc15953022989ad07ebaaa",modelName:"Dental Braces Model",source:"https://mint.gg/free-3d-models/dental-braces-model",orbit:"0deg 72deg 2.8m",stages:[{label:"Assessment & planning",detail:"The dentist checks tooth position and bite, then plans whether fixed braces are suitable."},{label:"Brackets & archwire",detail:"Small brackets are bonded to the teeth and connected with a shaped orthodontic wire."},{label:"Adjustments",detail:"The wire and attachments are reviewed and adjusted during planned follow-up visits."}]},
  { id:"ulcers",title:"Mouth Ulcers",hindi:"मुँह के छाले",description:"A close examination helps identify the cause of an oral sore and guide appropriate care.",model:"https://cdn.mint.gg/owned-artifacts/2f6fb35c1990ca10eec17cb7d61ee93d852cfd8221d5f9f57c5ca8e649efe959",modelName:"Gum Disease Model",source:"https://mint.gg/free-3d-models/gum-disease-model",orbit:"0deg 72deg 2.7m",stages:[{label:"Examination",detail:"The dentist checks the sore, its location and how long it has been present."},{label:"Cause review",detail:"Possible irritation, injury or other causes are considered before treatment is advised."},{label:"Care plan",detail:"Care is selected for the cause. Persistent or recurring ulcers need professional review."}]},
  { id:"implant",title:"Dental Implant",hindi:"डेंटल इम्प्लांट",description:"A titanium implant can support a replacement tooth when the jaw and gum assessment shows it is appropriate.",model:"https://cdn.mint.gg/owned-artifacts/06d1e13fd0ea9344dd06885cd45dcd185255774156fabf1d2d225a5e707f32f3",modelName:"Dental Implant Model",source:"https://mint.gg/free-3d-models/dental-implant-model",orbit:"0deg 72deg 2.8m",stages:[{label:"Planning & imaging",detail:"Examination and imaging help assess bone, gum health and suitability."},{label:"Implant placement",detail:"The implant is placed in the jaw using an approach selected for the individual case."},{label:"Final restoration",detail:"After healing, an abutment and a custom-made crown may be fitted."}]},
  { id:"aligners",title:"Aligners",hindi:"क्लियर अलाइनर्स",description:"A sequence of custom clear trays can move teeth in planned, gradual stages.",model:"https://cdn.mint.gg/owned-artifacts/e8d273d1ee4d95e49b60d2f962cb7c0e6ce100ea34f035493a4e0ccef0652cf8",modelName:"Clear Teeth Aligner",source:"https://mint.gg/free-3d-models/clear-teeth-aligner",orbit:"0deg 75deg 2.7m",stages:[{label:"Digital planning",detail:"The dentist assesses alignment and plans the intended tooth movements."},{label:"Custom trays",detail:"A series of clear aligners is made to fit the treatment plan."},{label:"Progress checks",detail:"Trays are changed as instructed and progress is reviewed by the dentist."}]},
  { id:"kids",title:"Kids Dentistry",hindi:"बच्चों की दंत चिकित्सा",description:"Age-appropriate dental care focuses on prevention, comfort and healthy development.",model:"https://cdn.mint.gg/owned-artifacts/c8e45a309eae98ce8acc1789e16b56696e5a71c58723106d1100ed0314c889fb",modelName:"Dental Teeth Model",source:"https://mint.gg/free-3d-models/dental-teeth-model",orbit:"0deg 70deg 2.8m",stages:[{label:"A gentle introduction",detail:"The child is introduced to the dental setting and the visit is explained simply."},{label:"Dental check-up",detail:"Teeth, gums and oral development are checked in an age-appropriate way."},{label:"Prevention",detail:"The dentist may discuss brushing, diet, fluoride or other preventive options."}]},
  { id:"laser",title:"Laser Dentistry",hindi:"लेज़र डेंटिस्ट्री",description:"Selected dental procedures may use laser devices when the dentist considers them suitable.",model:"https://cdn.mint.gg/owned-artifacts/16e77c76faab259edf392e69ad3216b46f72c002ae121438bd7cad9d021fa4e8",modelName:"Dental Drill Handpiece",source:"https://mint.gg/free-3d-models/dental-drill-handpiece",orbit:"35deg 70deg 2.6m",stages:[{label:"Clinical assessment",detail:"The dentist decides whether a laser-assisted approach is appropriate for the specific concern."},{label:"Laser-assisted care",detail:"A dental laser is used for the selected soft-tissue or other indicated procedure."},{label:"Aftercare",detail:"The dentist explains healing expectations and any follow-up care."}]},
  { id:"root-canal",title:"Root Canal Treatment",hindi:"रूट कैनाल ट्रीटमेंट",description:"The affected pulp is removed, the root canal system is cleaned and shaped, then sealed.",model:"https://cdn.mint.gg/owned-artifacts/e594622fa442baff6830490833521034351207f8aa9d994ee86c280e6585dbfd",modelName:"Root Canal Tooth Model",source:"https://mint.gg/free-3d-models/root-canal-tooth-model",orbit:"0deg 72deg 2.7m",stages:[{label:"Diagnosis",detail:"The tooth is examined and imaging may be used to assess the roots and surrounding area."},{label:"Cleaning the canals",detail:"The affected pulp is removed and the root canals are cleaned and shaped."},{label:"Sealing & restoration",detail:"The canals are filled and sealed; a suitable final restoration may be recommended."}]},
  { id:"crowns",title:"Dental Crowns",hindi:"डेंटल क्राउन",description:"A custom-made crown covers and protects a tooth that needs additional support.",model:"https://cdn.mint.gg/owned-artifacts/b8b6726782e4317bfa8220825b473a49fc86e74e1307e100c00973c7028df97d",modelName:"Dental Crown",source:"https://mint.gg/free-3d-models/dental-crown",orbit:"0deg 72deg 2.6m",stages:[{label:"Tooth preparation",detail:"The tooth is assessed and shaped as needed to make room for the crown."},{label:"Impression or scan",detail:"A record of the prepared tooth is used to make a crown that fits."},{label:"Crown fitting",detail:"The crown is checked for fit and bite, then secured as planned."}]},
  { id:"fillings",title:"Dental Fillings",hindi:"दाँतों की फिलिंग",description:"Damaged tooth structure is removed where needed and the prepared area is restored with a filling.",model:"https://cdn.mint.gg/owned-artifacts/6f0e55afc5029687449e14416bfd515ff051f5f3f214606b9054dee28831305a",modelName:"Dental Filling Cavity Model",source:"https://mint.gg/free-3d-models/dental-filling-cavity-model",orbit:"0deg 72deg 2.6m",stages:[{label:"Assessment",detail:"The dentist examines the tooth and determines whether a filling is suitable."},{label:"Preparation",detail:"Decay or damaged material is removed and the area is prepared."},{label:"Filling & finishing",detail:"Restorative material is placed, shaped and checked against the bite."}]},
  { id:"wisdom",title:"Wisdom Teeth Extraction",hindi:"अक्ल दाढ़ निकालना",description:"A wisdom tooth may be removed when its position or condition is causing a problem.",model:"https://cdn.mint.gg/owned-artifacts/a52a3468bb345e0656104da4a98ce1d1209680cf178d29d80902337630092730",modelName:"Human Wisdom Tooth",source:"https://mint.gg/free-3d-models/human-wisdom-tooth",orbit:"0deg 72deg 2.6m",stages:[{label:"Imaging & planning",detail:"The tooth position and nearby structures are assessed before a decision is made."},{label:"Removal",detail:"The tooth is removed using an approach selected for its position and complexity."},{label:"Recovery",detail:"The dentist provides instructions for pain control, cleaning and follow-up."}]},
  { id:"dentures",title:"Dentures",hindi:"डेंचर",description:"Removable dentures replace missing teeth and are designed around the patient's mouth.",model:"https://cdn.mint.gg/owned-artifacts/e51012a0aea5a1a3b25483d4a8d4ea78a557443274629eed880472e91362c7aa",modelName:"Removable Partial Denture",source:"https://mint.gg/free-3d-models/removable-partial-denture",orbit:"0deg 75deg 2.8m",stages:[{label:"Measurements",detail:"The dentist records the shape of the mouth and discusses the type of denture needed."},{label:"Custom fabrication",detail:"The denture is made to fit the recorded shape and planned tooth arrangement."},{label:"Fit & review",detail:"Fit, comfort and function are checked, with adjustments when needed."}]},
  { id:"gums",title:"Advanced Gum Treatment",hindi:"मसूड़ों का उन्नत उपचार",description:"Gum care is tailored to the health of the supporting tissues around the teeth.",model:"https://cdn.mint.gg/owned-artifacts/39369192f3ae6a52b1480e3e94d0b2d29e2d1970ec89ad5b96adcac581d61af3",modelName:"Human Gums and Teeth",source:"https://mint.gg/free-3d-models/human-gums-and-teeth",orbit:"0deg 72deg 2.8m",stages:[{label:"Gum assessment",detail:"The dentist checks gum health, inflammation and supporting tissues."},{label:"Deep cleaning",detail:"Professional cleaning below the gumline may be recommended where indicated."},{label:"Maintenance",detail:"A personalised cleaning and review schedule helps monitor gum health."}]},
];

function TreatmentGlyph({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 72 72" width="58" height="58" aria-hidden="true" {...common}>
      {id === "braces" && <>
        <path d="M17 18c0-5 4-8 9-8h20c5 0 9 3 9 8l-3 22c-1 9-7 17-16 17s-15-8-16-17z" />
        <path d="M18 31h36M24 27v8m12-8v8m12-8v8" />
        <rect x="21" y="28" width="6" height="6" rx="1"/><rect x="33" y="28" width="6" height="6" rx="1"/><rect x="45" y="28" width="6" height="6" rx="1"/>
      </>}
      {id === "ulcers" && <>
        <path d="M10 35c8-15 18-22 26-22s18 7 26 22c-8 15-18 22-26 22S18 50 10 35z"/>
        <ellipse cx="36" cy="35" rx="8" ry="6"/><path d="M32 35h8"/>
      </>}
      {id === "implant" && <>
        <path d="M20 13c0-5 5-8 16-8s16 3 16 8l-3 17c-1 5-5 8-13 8s-12-3-13-8z"/>
        <path d="M25 39h22l-3 8H28zM29 47l-3 5 4 4-3 5 4 4m12-18 3 5-4 4 3 5-4 4"/>
      </>}
      {id === "aligners" && <>
        <path d="M13 20c0-5 4-8 9-8h28c5 0 9 3 9 8l-4 23c-2 10-8 16-19 16s-17-6-19-16z"/>
        <path d="M14 25c13 7 31 7 44 0M18 18c11 5 25 5 36 0"/>
      </>}
      {id === "kids" && <>
        <circle cx="36" cy="31" r="23"/><path d="M26 28h.1M46 28h.1M27 39c5 7 13 7 18 0"/>
        <path d="M29 54c0 6 3 10 7 10s7-4 7-10"/>
      </>}
      {id === "laser" && <>
        <path d="M18 22c0-6 5-10 18-10s18 4 18 10l-4 22c-2 9-7 15-14 15s-12-6-14-15z"/>
        <path d="M36 2v7M8 12l6 6m44-6-6 6M5 34h8m46 0h8M36 23l-5 9h7l-5 10"/>
      </>}
      {id === "root-canal" && <>
        <path d="M18 14c0-6 6-9 18-9s18 3 18 9l-3 22c-1 8-6 13-10 17l-5 13-5-13c-4-4-9-9-10-17z"/>
        <path d="M36 30v27m-7-20c-1 8 1 13 7 20m7-20c1 8-1 13-7 20"/>
      </>}
      {id === "crowns" && <>
        <path d="M13 20l12 8 11-16 11 16 12-8-5 29H18z"/>
        <path d="M18 49h36M23 54h26"/>
      </>}
      {id === "fillings" && <>
        <path d="M17 15c0-6 6-10 19-10s19 4 19 10l-4 25c-1 8-7 13-15 13s-14-5-15-13z"/>
        <path d="M25 23c4-5 18-5 22 0l-3 9H28z"/>
      </>}
      {id === "wisdom" && <>
        <path d="M5 18c0-5 4-8 11-8s11 3 11 8l-2 19c-1 7-5 12-9 12S7 44 6 37z"/>
        <path d="M45 18c0-5 4-8 11-8s11 3 11 8l-2 19c-1 7-5 12-9 12s-8-5-9-12z"/>
      </>}
      {id === "dentures" && <>
        <path d="M9 27c8-12 17-17 27-17s19 5 27 17"/>
        <path d="M12 28h48v8c0 13-11 23-24 23S12 49 12 36z"/>
        <path d="M19 30v10m9-12v14m16-14v14m9-12v10"/>
      </>}
      {id === "gums" && <>
        <path d="M9 29c8-9 17-13 27-13s19 4 27 13v10c-8 6-17 9-27 9S17 45 9 39z"/>
        <path d="M17 29v10c0 6 3 9 7 9s7-3 7-9V26m8 0v13c0 6 3 9 7 9s7-3 7-9V29"/>
      </>}
    </svg>
  );
}

function ModelViewer({ treatment }: { treatment: Treatment }) {
  return createElement("model-viewer", {
    src: treatment.model,
    alt: treatment.modelName,
    "camera-controls": true,
    "auto-rotate": true,
    "auto-rotate-delay": "0",
    "rotation-per-second": "12deg",
    "interaction-prompt": "none",
    "loading": "lazy",
    "reveal": "auto",
    "shadow-intensity": "0.9",
    "shadow-softness": "0.9",
    "exposure": "1.05",
    "tone-mapping": "aces",
    "environment-image": "neutral",
    "camera-orbit": treatment.orbit,
    "field-of-view": "26deg",
    "touch-action": "pan-y",
    style: { display:"block", width:"100%", height:"100%", background:"transparent", "--poster-color":"transparent" } as CSSProperties,
  });
}

export default function TreatmentIndex() {
  const { language } = useLanguage();
  const [selected,setSelected] = useState<Treatment|null>(null);
  const [stage,setStage] = useState(0);
  useEffect(() => {
    if (document.querySelector('script[data-model-viewer="true"]')) return;
    const script=document.createElement("script");
    script.type="module";
    script.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
    script.integrity="sha384-wjsPzEO+lXOf7d9csIDfAQpPt2OKuUU3m0K9qsdKIuzX4N8czSF6hdh23eAbZa3p";
    script.crossOrigin="anonymous";
    script.dataset.modelViewer="true";
    document.head.appendChild(script);
  },[]);
  const close=()=>{setSelected(null);setStage(0);};
  useEffect(()=>{
    if(!selected)return;
    const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")close();};
    document.addEventListener("keydown",onKey);
    document.body.style.overflow="hidden";
    return()=>{document.removeEventListener("keydown",onKey);document.body.style.overflow="";};
  },[selected]);
  return <section id="treatments" className="treatment-index">
    <div className="treatment-index-head">
      <div><p className="treatment-kicker">CARE / 01—12</p><h2>{language==="hi"?"उपचार और देखभाल":"Treatments at Dr. Pandey’s"}</h2></div>
      <p>{language==="hi"?"हर उपचार को वास्तविक 3D मॉडल में देखें। किसी भी कार्ड को चुनें और प्रक्रिया के चरण जानें।":"Choose a treatment to explore its stages and view an illustrative 3D model."}</p>
    </div>
    <div className="treatment-card-grid">
      {treatments.map((t,index)=><button type="button" className="treatment-tile" key={t.id} onClick={()=>{setSelected(t);setStage(0);}}>
        <span className="treatment-tile-art"><span className="treatment-glyph"><TreatmentGlyph id={t.id}/></span><span className="treatment-tile-index">{String(index+1).padStart(2,"0")}</span><span className="treatment-tile-open">↗</span><span className="treatment-tile-drag">3D MODEL</span></span>
        <span className="treatment-tile-title">{language==="hi"?t.hindi:t.title}</span>
        <span className="treatment-tile-cta">EXPLORE PROCEDURE <span>↗</span></span>
      </button>)}
    </div>
    <p className="treatment-disclaimer">3D models are illustrative educational assets. They are not diagnostic tools or exact representations of a patient&apos;s anatomy or treatment outcome.</p>
    {selected&&<div className="treatment-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}>
      <section className="treatment-modal" role="dialog" aria-modal="true" aria-labelledby="treatment-modal-title">
        <div className="treatment-modal-top"><span>PROCEDURE STUDY / {String(treatments.findIndex(t=>t.id===selected.id)+1).padStart(2,"0")}</span><button type="button" className="treatment-modal-close" onClick={close} aria-label="Close treatment explainer">×</button></div>
        <div className="treatment-modal-body">
          <div className="treatment-model-wrap"><ModelViewer treatment={selected}/><span className="treatment-model-hint">DRAG TO ROTATE · PINCH OR SCROLL TO ZOOM</span><a className="treatment-model-source" href={selected.source} target="_blank" rel="noreferrer">3D ASSET / {selected.modelName} · CC0 ↗</a></div>
          <div className="treatment-explainer"><p className="treatment-kicker">HOW IT WORKS</p><h3 id="treatment-modal-title">{language==="hi"?selected.hindi:selected.title}</h3><p className="treatment-modal-description">{selected.description}</p>
            <div className="treatment-steps">{selected.stages.map((s,i)=><button key={s.label} type="button" className={stage===i?"treatment-step is-active":"treatment-step"} onClick={()=>setStage(i)}><span>{String(i+1).padStart(2,"0")}</span><span><strong>{s.label}</strong><small>{s.detail}</small></span><i>{stage===i?"●":"○"}</i></button>)}</div>
            <a className="treatment-enquire" href={CONTACT.whatsapp+"?text="+encodeURIComponent("Hello, I would like to enquire about "+selected.title+" at Dr. Pandey's Dental Hospital.")} target="_blank" rel="noreferrer">ENQUIRE ABOUT THIS TREATMENT <span>↗</span></a>
          </div>
        </div>
        <p className="treatment-modal-note">Illustrative 3D model for patient education only. The actual procedure, suitability and sequence vary by individual clinical assessment.</p>
      </section>
    </div>}
  </section>;
}
