"use client";

import { useState } from "react";
import { COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function RealCases() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [position, setPosition] = useState(50);
  return (
    <section id="cases" className="py-20 md:py-28">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="eyebrow text-terracotta">Fig. 06 / Clinical gallery</p><h2 className="display-font mt-4 text-5xl sm:text-6xl">{c.cases}</h2></div>
          <p className="max-w-md text-sm leading-7 text-muted-ink">{c.casesIntro}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[1, 2].map((n) => <div key={n} className="border border-dashed border-hairline p-3">
            <div className="relative aspect-[5/3] overflow-hidden case-placeholder">
              <div className="absolute inset-0 flex items-center justify-center"><span className="annotation">{`{{CASE_PHOTO_${n}_AFTER}}`}</span></div>
              <div className="absolute inset-y-0 left-0 flex items-center justify-center overflow-hidden border-r border-terracotta bg-[#e2d9ca]" style={{ width: `${position}%` }}>
                <span className="annotation whitespace-nowrap">{`{{CASE_PHOTO_${n}_BEFORE}}`}</span>
              </div>
              <div className="pointer-events-none absolute inset-y-0 border-l border-terracotta" style={{ left: `${position}%` }} />
              <span className="absolute bottom-3 left-3 bg-enamel/90 px-2 py-1 text-[9px] uppercase tracking-widest">{c.before}</span>
              <span className="absolute bottom-3 right-3 bg-enamel/90 px-2 py-1 text-[9px] uppercase tracking-widest">{c.after}</span>
            </div>
            <label className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-ink">
              <span className="shrink-0">{c.before}</span>
              <input aria-label={`Compare before and after case ${n}`} type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="w-full accent-[#C8553D]" />
              <span className="shrink-0">{c.after}</span>
            </label>
            <div className="mt-3 flex items-center justify-between gap-3"><span className="annotation">{`{{CASE_CAPTION_${n}}}`}</span><span className="annotation">Before / After</span></div>
          </div>)}
        </div>
        <p className="mt-5 text-[10px] uppercase tracking-widest text-muted-ink">{c.consent}</p>
      </div>
    </section>
  );
}
