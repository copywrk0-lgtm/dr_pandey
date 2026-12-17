"use client";

import { BUSINESS, CONTACT } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function Header() {
  const { language, setLanguage } = useLanguage();
  return (
    <header className="implant-header sticky top-0 z-50 border-b border-hairline bg-enamel/95 backdrop-blur-md">
      <div className="section-wrap flex min-h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 flex-col" aria-label={`${BUSINESS.name} home`}>
          <span className="display-font text-[21px] leading-none tracking-tight sm:text-2xl">Dr. Pandey&apos;s</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-ink">Dental Hospital <span className="font-normal tracking-[.12em]">· Uttam Nagar</span></span>
        </a>
        <nav className="flex items-center gap-3 sm:gap-6" aria-label="Main navigation">
          <a className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-ink transition hover:text-ink md:inline" href="#implant-approach">Our approach</a>
          <a className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-ink transition hover:text-ink md:inline" href="#treatments">Treatments</a>
          <a className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-ink transition hover:text-ink md:inline" href="#visit">Find us</a>
          <div className="flex items-center gap-1 text-xs" role="group" aria-label="Choose language">
            <button onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={`px-1.5 py-2 ${language === "en" ? "font-bold text-ink" : "text-muted-ink"}`}>EN</button>
            <span className="text-hairline">/</span>
            <button onClick={() => setLanguage("hi")} aria-pressed={language === "hi"} className={`hindi-font px-1.5 py-2 ${language === "hi" ? "font-bold text-ink" : "text-muted-ink"}`}>हिंदी</button>
          </div>
          <a href={CONTACT.call} className="cta-primary min-h-10 px-4" aria-label={`Call ${BUSINESS.name}`}>Call <span className="hidden sm:inline">clinic</span></a>
        </nav>
      </div>
    </header>
  );
}
