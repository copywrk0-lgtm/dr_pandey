"use client";

import { BUSINESS, CONTACT } from "@/lib/constants";
import { COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function TrustStrip() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <section className="border-y border-hairline bg-surface py-12">
      <div className="section-wrap">
        <p className="eyebrow text-muted-ink">{c.trust}</p>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div><p className="display-font text-4xl">5.0<span className="ml-2 text-xl text-terracotta">★</span></p><p className="mt-2 text-[10px] uppercase tracking-widest text-muted-ink">{c.ratingLabel}</p><p className="mt-1 text-xs text-muted-ink">{BUSINESS.reviews} {c.reviews}</p><a className="mt-3 inline-block text-[10px] underline underline-offset-4" href={CONTACT.googleListing} target="_blank" rel="noreferrer">View Google listing ↗</a></div>
          {BUSINESS.credentials.map((item) => <div key={item} className="border-l border-hairline pl-4"><p className="display-font text-2xl leading-tight">{item.split(" ")[0]}</p><p className="mt-2 text-[10px] uppercase tracking-widest text-muted-ink">{item.split(" ").slice(1).join(" ")}</p></div>)}
        </div>
      </div>
    </section>
  );
}
