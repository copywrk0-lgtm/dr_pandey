import { BUSINESS, CONTACT } from "@/lib/constants";

export default function ImplantFeature() {
  return (
    <section className="implant-feature">
      <div className="section-wrap implant-feature__inner">
        <div className="implant-feature__visual">
          <span className="eyebrow">02 / The components</span>
          <div className="implant-feature__rings" aria-hidden="true" />
          <svg viewBox="0 0 360 420" role="img" aria-label="Simplified illustration of a dental implant fixture">
            <defs><linearGradient id="feature-metal" x1="0" x2="1"><stop stopColor="#778390"/><stop offset=".48" stopColor="#f0f2f4"/><stop offset="1" stopColor="#8793a0"/></linearGradient></defs>
            <path d="M128 48H232L244 92L238 298Q236 324 210 348L180 375L150 348Q124 324 122 298L116 92Z" fill="url(#feature-metal)" stroke="#8793a0" strokeWidth="2"/>
            <path d="M120 116L240 145L119 177L239 208L117 241L237 273L124 304" fill="none" stroke="#667381" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M180 50V360" stroke="#fff" strokeWidth="5" opacity=".55"/>
            <path d="M180 375L166 397L194 397Z" fill="#8995a2"/>
          </svg>
          <span className="implant-feature__caption">SCHEMATIC ILLUSTRATION · NOT TO SCALE</span>
        </div>
        <div className="implant-feature__copy">
          <p className="eyebrow">A treatment, explained simply</p>
          <h2 className="implant-section-title">Understand every<br /><em>part of the process.</em></h2>
          <p>A dental implant restoration commonly involves a fixture placed in the jaw, an abutment that connects the components, and a visible crown. The exact materials, sequence and suitability vary from person to person.</p>
          <div className="implant-feature__list">
            <div><span>01</span><p><strong>Implant fixture</strong><small>A component planned for placement in the jawbone.</small></p></div>
            <div><span>02</span><p><strong>Abutment</strong><small>The connector between the implant and restoration.</small></p></div>
            <div><span>03</span><p><strong>Restoration</strong><small>The visible crown, designed for the individual case.</small></p></div>
          </div>
          <a href={CONTACT.call} className="implant-text-link">Ask about implant treatment <span>↗</span></a>
          <p className="implant-feature__disclaimer">Illustrative information only. Your dentist will explain the treatment options and risks relevant to your assessment.</p>
        </div>
      </div>
    </section>
  );
}
