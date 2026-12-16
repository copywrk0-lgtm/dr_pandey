"use client";

import { BUSINESS, CONTACT } from "@/lib/constants";
import { COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function VisitSection() {
  const { language } = useLanguage();
  const c = COPY[language];
  const mapQuery = encodeURIComponent(BUSINESS.address);
  return (
    <section id="visit" className="border-y border-hairline bg-surface py-20 md:py-28">
      <div className="section-wrap">
        <p className="eyebrow text-terracotta">Fig. 07 / Location study</p>
        <h2 className="display-font mt-4 text-5xl sm:text-6xl">{c.visit}</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div><p className="annotation">{c.hours}</p><p className="mt-3 text-lg">{BUSINESS.hours}</p></div>
            <div><p className="annotation">{c.address}</p><p className="mt-3 max-w-md text-sm leading-7">{BUSINESS.address}</p></div>
            <div><p className="annotation">{c.access}</p><ul className="mt-3 space-y-2 text-sm leading-6">{BUSINESS.facilities.map((item) => <li key={item} className="flex gap-3"><span className="text-terracotta">—</span>{item}</li>)}</ul></div>
            <div className="flex flex-wrap gap-3"><a className="cta-primary" href={CONTACT.directions} target="_blank" rel="noreferrer">{c.directions} ↗</a><a className="cta-secondary" href={CONTACT.call}>{c.call}</a></div>
          </div>
          <div className="min-h-[330px] border border-hairline bg-enamel">
            <iframe title="Map showing Dr. Pandey's Dental Hospital area in Uttam Nagar" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} width="100%" height="100%" style={{ minHeight: 330, border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
