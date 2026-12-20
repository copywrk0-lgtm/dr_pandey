"use client";

const parts = [
  ["01", "Enamel", "The translucent, mineral-rich outer shield."],
  ["02", "Dentin", "The resilient layer beneath the enamel."],
  ["03", "Pulp chamber", "The living centre of the tooth."],
  ["04", "Pulp horns", "Extensions of the pulp into the crown."],
  ["05", "Root canals", "Channels carrying vessels and nerves."],
  ["06", "Nerve fibres", "Sensory pathways within the pulp."],
  ["07", "Blood vessels", "The tooth's internal nutrient supply."],
  ["08", "Gingiva", "Protective tissue framing the tooth."],
  ["09", "Crown", "The visible, functional surface."],
  ["10", "Roots", "The anchors beneath the gumline."],
] as const;

export default function ToothAnatomy3D() {
  return (
    <section className="tooth-masterpiece" aria-label="Illustrated healthy tooth anatomy">
      <div className="tooth-masterpiece-topline"><span>THE ANATOMY OF A HEALTHY TOOTH</span><span>PLATE 01 <i>—</i> 10 STRUCTURES</span></div>
      <div className="tooth-masterpiece-stage">
        <div className="tooth-masterpiece-aura" />
        <div className="tooth-masterpiece-orbit tooth-masterpiece-orbit-one" />
        <div className="tooth-masterpiece-orbit tooth-masterpiece-orbit-two" />
        <div className="tooth-anatomy-illustration" role="img" aria-label="Illustration of a molar showing enamel, dentin, pulp and roots">
          <svg viewBox="0 0 420 520" aria-hidden="true">
            <defs>
              <linearGradient id="toothShell" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf6"/><stop offset=".48" stopColor="#e8e1d2"/><stop offset="1" stopColor="#b9ad98"/></linearGradient>
              <linearGradient id="toothDentin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8c98d"/><stop offset="1" stopColor="#b98750"/></linearGradient>
              <linearGradient id="toothPulp" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d77b65"/><stop offset="1" stopColor="#9e3e38"/></linearGradient>
            </defs>
            <ellipse cx="210" cy="472" rx="112" ry="18" fill="#183a3a" opacity=".13"/>
            <path d="M82 116 C72 54 120 35 165 51 C190 60 200 76 211 77 C224 75 237 57 263 50 C315 35 350 70 340 126 C331 178 306 212 298 265 L282 430 Q278 465 258 451 L222 324 Q214 297 204 324 L165 452 Q147 470 139 430 L122 263 C115 208 91 171 82 116Z" fill="url(#toothShell)" stroke="#a99e8c" strokeWidth="3"/>
            <path d="M111 121 C104 82 137 69 166 81 C190 91 199 106 211 108 C226 106 238 88 264 80 C294 72 321 91 312 128 C300 175 278 204 270 255 L257 390 L229 300 Q214 264 199 302 L159 402 L148 255 C141 203 120 165 111 121Z" fill="url(#toothDentin)" stroke="#ae8c5d" strokeWidth="2"/>
            <path d="M145 132 C144 111 164 105 181 116 L210 140 L240 115 C258 104 280 115 276 139 C270 178 250 198 244 239 L222 290 Q211 307 201 290 L176 238 C169 197 151 170 145 132Z" fill="url(#toothPulp)" stroke="#873c36" strokeWidth="2"/>
            <path d="M177 128 Q209 150 243 128 M211 150 L211 276 M198 269 L164 390 M222 269 L255 380" fill="none" stroke="#f2b6a1" strokeWidth="8" strokeLinecap="round"/>
            <path d="M185 136 Q205 148 210 160 Q217 145 238 133" fill="none" stroke="#f4d2b4" strokeWidth="5" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="tooth-masterpiece-caption"><span>ANATOMICAL STUDY</span><span>ILLUSTRATED VIEW <b>↗</b></span></div>
        <div className="tooth-callout tooth-callout-enamel"><i>01</i><span>ENAMEL</span></div>
        <div className="tooth-callout tooth-callout-dentin"><i>02</i><span>DENTIN</span></div>
        <div className="tooth-callout tooth-callout-pulp"><i>03</i><span>PULP</span></div>
        <div className="tooth-callout tooth-callout-root"><i>04</i><span>ROOT CANALS</span></div>
      </div>
      <div className="tooth-masterpiece-legend">
        <div className="tooth-masterpiece-legend-head"><span>INSIDE THE TOOTH</span><span>ANATOMICAL STRUCTURES</span></div>
        <div className="tooth-masterpiece-parts">{parts.map(([number, name, detail]) => <div className="tooth-masterpiece-part" key={number}><span>{number}</span><div><strong>{name}</strong><p>{detail}</p></div></div>)}</div>
      </div>
      <div className="tooth-masterpiece-foot"><span>HUMAN MOLAR · LONGITUDINAL SECTION</span><span>EDUCATIONAL ILLUSTRATION</span></div>
      <p className="tooth-masterpiece-note">Illustrative anatomy for patient education. Individual anatomy and treatment needs vary.</p>
    </section>
  );
}
