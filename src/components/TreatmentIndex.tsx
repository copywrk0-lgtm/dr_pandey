"use client";

import { useState } from "react";
import { BUSINESS, COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function TreatmentIndex() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [open, setOpen] = useState<string | null>("rct");
  return (
    <section id="treatments" className="py-20 md:py-28">
      <div className="section-wrap grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="eyebrow text-terracotta">Index / 09 entries</p>
          <h2 className="display-font mt-4 text-5xl leading-none sm:text-6xl">{c.treatments}</h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted-ink">{c.treatmentIntro}</p>
        </div>
        <div className="border-t border-hairline">
          {BUSINESS.treatments.map((treatment) => (
            <div key={treatment.id} className="border-b border-hairline">
              <button className="flex w-full items-center justify-between gap-4 py-5 text-left" onClick={() => setOpen(open === treatment.id ? null : treatment.id)} aria-expanded={open === treatment.id}>
                <span className="flex min-w-0 items-baseline gap-4">
                  <span className="plate-number shrink-0 text-[10px] text-terracotta">Fig. {treatment.figure}</span>
                  <span className={`text-sm sm:text-base ${open === treatment.id ? "font-semibold" : ""}`}>{language === "hi" ? treatment.hi : treatment.en}</span>
                </span>
                <span className="shrink-0 text-xl font-light" aria-hidden="true">{open === treatment.id ? "−" : "+"}</span>
              </button>
              {open === treatment.id && <div className="pb-6 pl-[58px] pr-8 text-sm leading-7 text-muted-ink">{treatment.detail}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
