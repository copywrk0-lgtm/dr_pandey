"use client";
import { useLanguage } from "@/components/SiteShell";
import { BUSINESS, CONTACT } from "@/lib/constants";
const copy={
 en:{
  heroTag:"DENTAL CARE / UTTAM NAGAR / NEW DELHI",left:"Innovative tooth\nrestoration for a",right:"healthy and\nconfident smile",book:"Book a consultation",scroll:"SCROLL TO EXPLORE",
  partnerTag:"THE CLINIC, RECONSIDERED",partnerTitle:"More than a clinic, your smile partner",partnerIntro:"A thoughtful approach to dental care, shaped around the person behind every smile.",
  cards:[["Experienced specialists","Care guided by clinical assessment and the needs of each individual."],["Personalised approach","Treatment options explained clearly, with your questions at the centre."],["Advanced technology","Modern diagnostic and restorative tools selected for your care."],["Safety standards","A careful approach to hygiene, clinical protocols and patient wellbeing."],["Comfort, considered","A welcoming environment and clear communication at every step."]],
  numbersTag:"A LITTLE CONTEXT",numbersBody:"A considered approach to care, from the first conversation to treatment planning.",qualityTag:"QUALITY & CARE",qualityLeft:"Care built on",qualityRight:"trust and clarity",qualityBody:"Good dental care starts with listening, careful assessment and an honest explanation of your options.",
  serviceTag:"TREATMENT OVERVIEW",serviceTitle:"Expert care for every smile",services:["Dental implants","Diagnosis & treatment planning","Prosthetics","Orthopaedic dentistry"],serviceNote:"Treatment suitability is determined after an individual clinical assessment.",
  portraitTag:"PEOPLE FIRST",portraitTitle:"Every smile has a story.",portraitNote:"Illustrative images",
  address:"VISIT THE CLINIC",hours:"CLINIC HOURS",map:"OPEN IN MAPS",call:"CALL CLINIC",schematic:"SCHEMATIC ILLUSTRATION · NOT TO SCALE"
 },
 hi:{
  heroTag:"दंत चिकित्सा / उत्तम नगर / नई दिल्ली",left:"दाँतों की आधुनिक बहाली, ताकि मिले",right:"स्वस्थ और आत्मविश्वास भरी मुस्कान",book:"परामर्श के लिए पूछें",scroll:"आगे देखने के लिए स्क्रॉल करें",
  partnerTag:"क्लिनिक को नए नज़रिए से",partnerTitle:"सिर्फ़ क्लिनिक नहीं, आपकी मुस्कान का साथी",partnerIntro:"हर मुस्कान के पीछे मौजूद व्यक्ति को ध्यान में रखकर दंत चिकित्सा की देखभाल।",
  cards:[["अनुभवी विशेषज्ञ","क्लिनिकल जाँच और हर व्यक्ति की ज़रूरतों के अनुसार देखभाल।"],["व्यक्तिगत तरीका","उपचार के विकल्प स्पष्ट रूप से समझाना और आपके सवालों को महत्व देना।"],["आधुनिक तकनीक","देखभाल की ज़रूरत के अनुसार आधुनिक जाँच और उपचार उपकरण।"],["सुरक्षा मानक","स्वच्छता, क्लिनिकल प्रोटोकॉल और मरीज़ों की भलाई पर ध्यान।"],["आराम का ध्यान","हर चरण पर स्वागतपूर्ण माहौल और स्पष्ट बातचीत।"]],
  numbersTag:"कुछ जानकारी",numbersBody:"पहली बातचीत से लेकर उपचार की योजना तक, देखभाल का एक सोच-समझकर अपनाया गया तरीका।",qualityTag:"गुणवत्ता और देखभाल",qualityLeft:"देखभाल की नींव",qualityRight:"भरोसा और स्पष्टता",qualityBody:"अच्छी दंत चिकित्सा की शुरुआत आपकी बात सुनने, सावधानीपूर्वक जाँच और विकल्पों की ईमानदार जानकारी से होती है।",
  serviceTag:"उपचार की जानकारी",serviceTitle:"हर मुस्कान के लिए विशेषज्ञ देखभाल",services:["डेंटल इम्प्लांट","जाँच और उपचार योजना","प्रोस्थेटिक्स","ऑर्थोपेडिक डेंटिस्ट्री"],serviceNote:"उपचार की उपयुक्तता व्यक्तिगत क्लिनिकल जाँच के बाद तय होती है।",
  portraitTag:"लोग सबसे पहले",portraitTitle:"हर मुस्कान की अपनी कहानी है।",portraitNote:"उदाहरण के लिए चित्र",
  address:"क्लिनिक का पता",hours:"क्लिनिक का समय",map:"मैप में खोलें",call:"क्लिनिक को कॉल करें",schematic:"योजनात्मक चित्र · वास्तविक माप के अनुसार नहीं"
 }};
export default function Home(){
 const {language}=useLanguage();const c=copy[language];
 return <main id="top" className="cinematic-site">
  <section className="cinematic-hero" aria-labelledby="hero-title">
   <div className="hero-topline"><span>{c.heroTag}</span><span>01 — 07</span></div>
   <div className="hero-copy-grid">
    <h1 id="hero-title"><span className="hero-mask"><span className="hero-word">{c.left}</span></span></h1>
    <div className="hero-right"><p className="hero-display"><span className="hero-mask"><span className="hero-word">{c.right}</span></span></p><a className="glass-cta" href={CONTACT.whatsapp+"?text="+encodeURIComponent("Hello, I would like to book a consultation at "+BUSINESS.name+".")}>{c.book}<span>↗</span></a></div>
   </div>
   <div className="hero-foot"><span className="hero-stat"><strong>01</strong><small>PERSON-CENTRED DENTAL CARE</small></span><span>{c.schematic}</span><a href="#partner">{c.scroll} ↓</a></div>
  </section>
  <section id="tooth-replacement" className="tooth-replacement" data-stage="0" aria-labelledby="tooth-replacement-title">
   <div className="tooth-stage-copy">
    <div className="tooth-caption is-active" data-tooth-caption="0"><span className="section-tag">02 / RESTORATIVE CARE</span><h2 id="tooth-replacement-title">When a tooth can&apos;t be saved</h2><p>When damage reaches beyond what restorative care can predictably preserve, extraction may be considered.</p></div>
    <div className="tooth-caption" data-tooth-caption="1"><span className="section-tag">ASSESSMENT FIRST</span><h2>Decay can progress beneath the surface.</h2><p>A clinical assessment helps determine the extent of damage and the options available.</p></div>
    <div className="tooth-caption" data-tooth-caption="2"><span className="section-tag">IMPLANT PLACEMENT</span><h2>A replacement root is positioned.</h2><p>A dental implant is placed in the jaw to support a replacement tooth, when clinically suitable.</p></div>
    <div className="tooth-caption" data-tooth-caption="3"><span className="section-tag">RESTORATION</span><h2>A new tooth, planned for your bite.</h2><p>An abutment connects the implant to a custom-made crown designed around your individual needs.</p></div>
    <p className="tooth-stage-note">Illustrative. Treatment depends on individual assessment.</p>
   </div>
   <div className="tooth-stage-progress" aria-hidden="true"><span className="tooth-progress-track"><i/></span><div className="tooth-progress-labels"><span>01</span><span>02</span><span>03</span><span>04</span></div></div>
   <output className="tooth-debug-readout" data-tooth-debug aria-live="off">0.00</output>{/* REMOVE DEBUG */}
  </section>
  {/* Reminder: add only clinic-verified experience, location-count and certification claims. */}
  <section id="partner" className="partner-section">
   <div className="section-heading partner-heading"><span className="section-tag">02 / {c.partnerTag}</span><h2>{c.partnerTitle}</h2><p>{c.partnerIntro}</p></div>
   <div className="partner-window"><div className="partner-track">{c.cards.map(([title,body],i)=><article className="partner-card" key={title}><div className="partner-card-top"><span>0{i+1}</span><span>DRP / CARE</span></div><div><h3>{title}</h3><p>{body}</p></div><span className="partner-card-arrow">↗</span></article>)}</div></div>
   <div className="partner-hint">01 — 05 <span>SWIPE OR SCROLL TO EXPLORE</span></div>
  </section>
  <section id="numbers" className="numbers-section"><span className="section-tag">03 / {c.numbersTag}</span><p className="numbers-copy">{c.numbersBody}</p></section>
  <section id="quality" className="quality-section"><span className="section-tag">04 / {c.qualityTag}</span><div className="quality-words"><h2 className="quality-word">{c.qualityLeft}</h2><h2 className="quality-word">{c.qualityRight}</h2></div><p className="quality-body">{c.qualityBody}</p><span className="quality-caption">{c.schematic}</span></section>
  <section id="services" className="services-section"><div className="services-title"><span className="section-tag">05 / {c.serviceTag}</span><h2>{c.serviceTitle}</h2><p>{c.serviceNote}</p></div><div className="service-list">{c.services.map((service,i)=><a href={CONTACT.call} className="service-row" key={service}><span>0{i+1}</span><strong>{service}</strong><span className="service-arrow">↗</span></a>)}</div></section>
  <section id="portraits" className="portraits-section"><span className="section-tag">06 / {c.portraitTag}</span><h2>{c.portraitTitle}</h2><div className="portrait-fan">
   <figure className="portrait-card portrait-one"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=760&auto=format&fit=crop&q=85" alt="Illustrative portrait of a smiling woman"/><figcaption>01 / A SMILE, A STORY</figcaption></figure>
   <figure className="portrait-card portrait-two"><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=760&auto=format&fit=crop&q=85" alt="Illustrative portrait of a smiling man"/><figcaption>02 / A SMILE, A STORY</figcaption></figure>
   <figure className="portrait-card portrait-three"><img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=760&auto=format&fit=crop&q=85" alt="Illustrative portrait of a smiling woman"/><figcaption>03 / A SMILE, A STORY</figcaption></figure>
  </div><p className="portrait-note">{c.portraitNote}</p></section>

 </main>;
}