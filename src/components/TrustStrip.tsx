"use client";

import { BUSINESS, CONTACT, COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function TrustStrip() {
  const { language } = useLanguage();
  const c = COPY[language];

  return (
    <section className="border-y border-hairline bg-surface py-12">
      <div className="section-wrap">
        <p className="eyebrow text-muted-ink">{c.trust}</p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="display-font text-4xl">
              {BUSINESS.rating}<span className="ml-2 text-xl text-terracotta">★</span>
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-ink">{c.ratingLabel}</p>
          </div>
          <a className="border-b border-hairline pb-1 text-[10px] uppercase tracking-widest hover:border-terracotta" href={CONTACT.googleListing} target="_blank" rel="noreferrer">
            View Google listing ↗
          </a>
        </div>
      </div>
    </section>
  );
}
