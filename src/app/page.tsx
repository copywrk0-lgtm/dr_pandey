"use client";

import { BUSINESS, CONTACT, COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";
import ImplantFeature from "@/components/ImplantFeature";
import TreatmentIndex from "@/components/TreatmentIndex";
import TrustStrip from "@/components/TrustStrip";
import ClinicPlaceholders from "@/components/ClinicPlaceholders";
import RealCases from "@/components/RealCases";
import VisitSection from "@/components/VisitSection";
import AppointmentForm from "@/components/AppointmentForm";

export default function Home() {
  const { language } = useLanguage();
  const c = COPY[language];
  const whatsappMessage = `Hello, I would like to enquire about an appointment at ${BUSINESS.name}.`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness"],
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop at Plot No. 8A, 40 Feet Rd, Deep Vihar, Vikas Nagar",
      addressLocality: "Uttam Nagar, New Delhi",
      addressRegion: "Delhi",
      postalCode: "110059",
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 09:30-22:30",
    hasMap: CONTACT.directions,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.reviews,
    },
    knowsAbout: [...BUSINESS.treatments.map((item) => item.en), ...BUSINESS.credentials],
  };

  return (
    <main id="top" className="implant-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="implant-hero">
        <div className="implant-hero__copy">
          <p className="eyebrow">{language === "hi" ? "डेंटल इम्प्लांट · उत्तम नगर · पश्चिमी दिल्ली" : "Dental implants · Uttam Nagar · West Delhi"}</p>
          <h1 className="implant-display">{language === "hi" ? "आत्मविश्वास से मुस्कुराने की शुरुआत।" : <>A new foundation<br /><em>for your smile.</em></>}</h1>
          <p className="implant-hero__intro">{language === "hi" ? "दाँतों के विकल्पों को समझने, अपनी ज़रूरतों पर चर्चा करने और सही सलाह पाने के लिए क्लिनिक से मिलें।" : "Thoughtful guidance for replacing missing teeth. Explore your options and speak with our dental team about a treatment plan suited to you."}</p>
          <div className="implant-hero__actions">
            <a href={CONTACT.whatsapp + "?text=" + encodeURIComponent(whatsappMessage)} target="_blank" rel="noreferrer" className="implant-button">{language === "hi" ? "परामर्श के लिए पूछें" : "Enquire about a consultation"} <span>↗</span></a>
            <a href="#implant-approach" className="implant-text-link">{language === "hi" ? "और जानें" : "Explore the approach"} <span>↓</span></a>
          </div>
          <div className="implant-hero__note"><span className="implant-note-mark" /> {language === "hi" ? "हर उपचार योजना व्यक्तिगत जाँच के बाद" : "Every treatment plan begins with an individual assessment"}</div>
        </div>

        <div className="implant-hero__visual" aria-label="Illustrative dental implant product study">
          <div className="implant-visual-top"><span>FIG. 01 / IMPLANT STUDY</span><span>DR. PANDEY&apos;S · NEW DELHI</span></div>
          <div className="implant-orbit implant-orbit--one" />
          <div className="implant-orbit implant-orbit--two" />
          <div className="implant-crosshair implant-crosshair--a" />
          <div className="implant-crosshair implant-crosshair--b" />
          <svg className="implant-render" viewBox="0 0 440 600" role="img" aria-labelledby="implant-title implant-desc">
            <title id="implant-title">Illustrative dental implant and crown</title>
            <desc id="implant-desc">A stylised product illustration showing a ceramic crown, abutment and threaded titanium implant. Not a clinical or patient-specific model.</desc>
            <defs>
              <linearGradient id="crown" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fffefa"/><stop offset=".38" stopColor="#e5e4e1"/><stop offset=".72" stopColor="#c9cbd0"/><stop offset="1" stopColor="#f8f7f3"/></linearGradient>
              <linearGradient id="titanium" x1="0" x2="1"><stop offset="0" stopColor="#727d88"/><stop offset=".22" stopColor="#e4e8eb"/><stop offset=".48" stopColor="#8c98a3"/><stop offset=".7" stopColor="#f2f4f5"/><stop offset="1" stopColor="#68737e"/></linearGradient>
              <linearGradient id="abutment" x1="0" x2="1"><stop offset="0" stopColor="#8c969f"/><stop offset=".5" stopColor="#f4f5f5"/><stop offset="1" stopColor="#77838d"/></linearGradient>
              <filter id="implant-shadow" x="-40%" y="-20%" width="180%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
            </defs>
            <ellipse cx="222" cy="530" rx="93" ry="17" fill="#9aa3b1" opacity=".18" filter="url(#implant-shadow)"/>
            <g className="implant-model">
              <path d="M148 78 C151 31 190 17 221 18 C260 17 291 44 293 83 C295 117 278 145 260 169 L249 206 L190 206 L180 169 C159 143 144 112 148 78Z" fill="url(#crown)" stroke="#aeb5bd" strokeWidth="1.5"/>
              <path d="M160 73 C166 43 190 30 218 29 C198 50 190 91 197 133 C179 120 160 101 160 73Z" fill="#fff" opacity=".65"/>
              <path d="M191 199 L250 199 L257 243 L184 243Z" fill="url(#abutment)" stroke="#87919b" strokeWidth="1.5"/>
              <path d="M183 239 L258 239 L271 269 L269 438 Q267 468 241 488 L219 506 L197 488 Q171 467 170 438 L169 269Z" fill="url(#titanium)" stroke="#7d8994" strokeWidth="1.8"/>
              <path d="M181 280 L259 303 L178 326 L263 350 L176 375 L262 399 L174 425 L254 450" fill="none" stroke="#65717c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity=".75"/>
              <path d="M194 254 L195 452" stroke="#fff" strokeWidth="5" opacity=".48"/>
              <path d="M240 255 L237 466" stroke="#56616b" strokeWidth="3" opacity=".35"/>
              <path d="M197 488 Q219 512 241 488" fill="none" stroke="#65717c" strokeWidth="2"/>
            </g>
            <g fill="none" stroke="#a7afbb" strokeWidth="1">
              <path d="M293 92 L365 65 L404 65"/><path d="M255 221 L350 221 L389 196"/><path d="M269 372 L352 372 L397 397"/>
            </g>
            <g fill="#66717f" fontFamily="Arial,sans-serif" fontSize="9" letterSpacing="2">
              <text x="366" y="55">CERAMIC</text><text x="366" y="68">CROWN</text>
              <text x="351" y="210">ABUTMENT</text>
              <text x="355" y="389">TITANIUM</text><text x="355" y="402">FIXTURE</text>
            </g>
          </svg>
          <div className="implant-visual-caption"><span>01 — 03</span><span> CROWN / ABUTMENT / FIXTURE</span></div>
          <span className="implant-visual-side">ILLUSTRATIVE COMPONENT STUDY · NOT TO SCALE</span>
        </div>
        <div className="implant-hero__bottom"><span>CONSIDERED CARE. CLEAR GUIDANCE.</span><span>SCROLL TO DISCOVER <span aria-hidden="true">↓</span></span></div>
      </section>

      <section id="implant-approach" className="implant-intro section-wrap">
        <div><p className="eyebrow">01 / A considered approach</p><h2 className="implant-section-title">Precision begins<br /><em>with understanding.</em></h2></div>
        <div className="implant-intro__body"><p>A dental implant is one option for replacing a missing tooth. Whether it is suitable depends on your oral health, bone support, medical history and individual goals.</p><p>At Dr. Pandey&apos;s Dental Hospital, start with a conversation and a clinical assessment. Your dentist can explain the available options, expected steps, benefits and limitations before you decide.</p><a className="implant-text-link" href={CONTACT.call}>Speak with the clinic <span>↗</span></a></div>
      </section>

      <ImplantFeature />
      <TreatmentIndex />
      <TrustStrip />
      <ClinicPlaceholders />
      <RealCases />
      <VisitSection />
      <AppointmentForm />
    </main>
  );
}
