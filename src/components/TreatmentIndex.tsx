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
  { id:"root-canal",title:"Root Canal Treatment",hindi:"रूट कैनाल ट्रीटमेंट",description:"The affected pulp is removed, the root canal system is cleaned and shaped, then sealed.",model:"https://cdn.mint.gg/owned-artifacts/e594622fa442baff6830490833521034351207f8aa9d994ee86c280e6585dbfd",modelName:"Root Canal Tooth Model",source:"https://mint.gg/free-3d-models/root-canal-tooth-model",orbit:"0deg 72deg 2.7m",stages:[{label:"Diagnosis",detail:"The tooth is examined and imaging may be used to assess the roots and surrounding area."},{label:"Cleaning the canals",detail:"The affected pulp is removed and the root canals are cleaned and shaped."},{label:"Sealing & restoration",detail:"The canals are filled and sealed; a suitable final restoration may be recommended."}]},
  { id:"implant",title:"Dental Implants",hindi:"डेंटल इम्प्लांट",description:"A titanium implant can support a replacement tooth when the jaw and gum assessment shows it is appropriate.",model:"https://cdn.mint.gg/owned-artifacts/06d1e13fd0ea9344dd06885cd45dcd185255774156fabf1d2d225a5e707f32f3",modelName:"Dental Implant Model",source:"https://mint.gg/free-3d-models/dental-implant-model",orbit:"0deg 72deg 2.8m",stages:[{label:"Planning & imaging",detail:"Examination and imaging help assess bone, gum health and suitability."},{label:"Implant placement",detail:"The implant is placed in the jaw using an approach selected for the individual case."},{label:"Final restoration",detail:"After healing, an abutment and a custom-made crown may be fitted."}]},
  { id:"braces",title:"Braces",hindi:"दाँतों में ब्रेसेज़",description:"Brackets and an archwire apply carefully planned forces to guide tooth alignment over time.",model:"https://cdn.mint.gg/owned-artifacts/e431e0d297a25e109e18dc0a077ff2461923ca941cbc15953022989ad07ebaaa",modelName:"Dental Braces Model",source:"https://mint.gg/free-3d-models/dental-braces-model",orbit:"0deg 72deg 2.8m",stages:[{label:"Assessment & planning",detail:"The dentist checks tooth position and bite, then plans whether fixed braces are suitable."},{label:"Brackets & archwire",detail:"Small brackets are bonded to the teeth and connected with a shaped orthodontic wire."},{label:"Adjustments",detail:"The wire and attachments are reviewed and adjusted during planned follow-up visits."}]},
  { id:"aligners",title:"Clear Aligners",hindi:"क्लियर अलाइनर्स",description:"A sequence of custom clear trays can move teeth in planned, gradual stages.",model:"https://cdn.mint.gg/owned-artifacts/e8d273d1ee4d95e49b60d2f962cb7c0e6ce100ea34f035493a4e0ccef0652cf8",modelName:"Clear Teeth Aligner",source:"https://mint.gg/free-3d-models/clear-teeth-aligner",orbit:"0deg 75deg 2.7m",stages:[{label:"Digital planning",detail:"The dentist assesses alignment and plans the intended tooth movements."},{label:"Custom trays",detail:"A series of clear aligners is made to fit the treatment plan."},{label:"Progress checks",detail:"Trays are changed as instructed and progress is reviewed by the dentist."}]},
  { id:"extractions",title:"Tooth Extractions",hindi:"दाँत निकालना",description:"A tooth may be removed when advised after examination and assessment of its position.",model:"https://cdn.mint.gg/owned-artifacts/a52a3468bb345e0656104da4a98ce1d1209680cf178d29d80902337630092730",modelName:"Human Wisdom Tooth",source:"https://mint.gg/free-3d-models/human-wisdom-tooth",orbit:"0deg 72deg 2.6m",stages:[{label:"Examination & imaging",detail:"The tooth and nearby structures are assessed before a decision is made."},{label:"Removal",detail:"The tooth is removed using an approach selected for its position and complexity."},{label:"Aftercare",detail:"The dentist provides instructions for recovery, cleaning and follow-up."}]},
  { id:"crowns",title:"Crowns & Bridges",hindi:"क्राउन और ब्रिज",description:"Custom-made restorations can protect damaged teeth or replace missing teeth.",model:"https://cdn.mint.gg/owned-artifacts/b8b6726782e4317bfa8220825b473a49fc86e74e1307e100c00973c7028df97d",modelName:"Dental Crown",source:"https://mint.gg/free-3d-models/dental-crown",orbit:"0deg 72deg 2.6m",stages:[{label:"Assessment & preparation",detail:"The dentist assesses the tooth or gap and prepares the supporting teeth when needed."},{label:"Impression or scan",detail:"A record of the prepared area is used to make a restoration that fits."},{label:"Fitting",detail:"The restoration is checked for fit and bite, then secured as planned."}]},
  { id:"pediatric",title:"Children's Dentistry",hindi:"बच्चों की दंत चिकित्सा",description:"Age-appropriate dental care focuses on prevention, comfort and healthy development.",model:"https://cdn.mint.gg/owned-artifacts/c8e45a309eae98ce8acc1789e16b56696e5a71c58723106d1100ed0314c889fb",modelName:"Dental Teeth Model",source:"https://mint.gg/free-3d-models/dental-teeth-model",orbit:"0deg 70deg 2.8m",stages:[{label:"A gentle introduction",detail:"The child is introduced to the dental setting and the visit is explained simply."},{label:"Dental check-up",detail:"Teeth, gums and oral development are checked in an age-appropriate way."},{label:"Prevention",detail:"The dentist may discuss brushing, diet, fluoride or other preventive options."}]},
  { id:"whitening",title:"Teeth Whitening",hindi:"दाँतों को सफ़ेद करना",description:"A cosmetic option to lighten tooth colour. A dental assessment helps determine whether it is suitable.",model:"https://cdn.mint.gg/owned-artifacts/c8e45a309eae98ce8acc1789e16b56696e5a71c58723106d1100ed0314c889fb",modelName:"Dental Teeth Model",source:"https://mint.gg/free-3d-models/dental-teeth-model",orbit:"0deg 70deg 2.8m",stages:[{label:"Dental assessment",detail:"The dentist checks oral health and discusses the cause of tooth discolouration."},{label:"Suitability & options",detail:"Available whitening options and any risks are explained before treatment."},{label:"Aftercare",detail:"The dentist discusses sensitivity, maintenance and realistic expectations."}]},
  { id:"emergency",title:"Emergency Toothache Care",hindi:"दाँत के दर्द में आपातकालीन देखभाल",description:"Prompt dental assessment can help identify the cause of urgent tooth pain and guide next steps.",model:"https://cdn.mint.gg/owned-artifacts/e594622fa442baff6830490833521034351207f8aa9d994ee86c280e6585dbfd",modelName:"Root Canal Tooth Model",source:"https://mint.gg/free-3d-models/root-canal-tooth-model",orbit:"0deg 72deg 2.7m",stages:[{label:"Urgent assessment",detail:"The dentist reviews pain, symptoms and relevant dental history."},{label:"Identify the cause",detail:"An examination and, when needed, imaging help guide the diagnosis."},{label:"Discuss care",detail:"The next step depends on the cause and the clinical findings."}]},
];

function ModelViewer({ treatment, compact=false }: { treatment: Treatment; compact?: boolean }) {
  return createElement("model-viewer", {
    src: treatment.model,
    alt: treatment.modelName,
    "camera-controls": !compact,
    "auto-rotate": true,
    "auto-rotate-delay": "0",
    "rotation-per-second": compact ? "18deg" : "12deg",
    "interaction-prompt": "none",
    "loading": "lazy",
    "reveal": "auto",
    "shadow-intensity": compact ? "0.55" : "0.9",
    "shadow-softness": "0.9",
    "exposure": "1.05",
    "tone-mapping": "aces",
    "environment-image": "neutral",
    "camera-orbit": treatment.orbit,
    "field-of-view": compact ? "30deg" : "26deg",
    "touch-action": "pan-y",
    "disable-zoom": compact,
    style: { display:"block", width:"100%", height:compact?"148px":"100%", background:"transparent", "--poster-color":"transparent" } as CSSProperties,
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
      <div><p className="treatment-kicker">CARE / 01—09</p><h2>{language==="hi"?"उपचार और देखभाल":"Care for every stage of your smile."}</h2></div>
      <p>{language==="hi"?"हर उपचार को वास्तविक 3D मॉडल में देखें। किसी भी कार्ड को चुनें और प्रक्रिया के चरण जानें।":"Explore the clinic’s listed treatments through illustrative 3D models. Open a card to rotate the model and understand the main stages of care."}</p>
    </div>
    <div className="treatment-card-grid">
      {treatments.map((t,index)=><button type="button" className="treatment-tile" key={t.id} onClick={()=>{setSelected(t);setStage(0);}}>
        <span className="treatment-tile-art"><ModelViewer treatment={t} compact/><span className="treatment-tile-index">{String(index+1).padStart(2,"0")}</span><span className="treatment-tile-open">↗</span><span className="treatment-tile-drag">3D MODEL</span></span>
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
