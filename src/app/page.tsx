 "use client";

import { BUSINESS, CONTACT, COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";
import ToothIllustration from "@/components/ToothIllustration";
import ToothLab from "@/components/ToothLab";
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
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="section-wrap grid min-h-[680px] items-center gap-8 py-14 md:min-h-[760px] md:grid-cols-[1fr_1fr] md:gap-12 md:py-20">
        <div className="relative z-10">
          <p className="eyebrow text-terracotta">{c.eyebrow}</p>
          <h1 className="display-font mt-7 max-w-[760px] text-[clamp(3.4rem,8vw,7.6rem)] leading-[.91] tracking-[-.045em]">{c.heroTitle}</h1>
          <div className="mt-8 h-px max-w-lg bg-hairline" />
          <p className="mt-7 max-w-md text-sm leading-7 text-muted-ink md:text-base">{c.heroBody}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={CONTACT.call} className="cta-primary">{c.call} ↗</a>
            <a href={`${CONTACT.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noreferrer" className="cta-secondary">{c.whatsapp} ↗</a>
          </div>
          <div className="mt-14 flex items-center gap-5">
            <div><p className="display-font text-3xl">5.0 <span className="text-lg text-terracotta">★</span></p><p className="annotation mt-1">Google · {BUSINESS.reviews} reviews</p></div>
            <div className="h-10 w-px bg-hairline" />
            <div><p className="text-xs font-semibold">{BUSINESS.hours}</p><p className="annotation mt-1">Open every day</p></div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[570px]">
          <div className="absolute -left-2 top-8 z-10 hidden text-right md:block"><p className="annotation">Fig. 01</p><p className="annotation mt-1">Dental anatomy</p></div>
          <div className="tooth-stage border border-hairline p-5 sm:p-8"><ToothIllustration /></div>
          <div className="mt-3 flex items-center justify-between"><span className="annotation">Enamel / Dentin / Pulp / Root</span><span className="plate-number text-[9px] text-muted-ink">01 — 04</span></div>
          <div className="measure-ticks mt-3" />
        </div>
      </section>

      <div className="border-y border-hairline py-4">
        <div className="section-wrap flex flex-wrap items-center justify-between gap-3">
          {BUSINESS.credentials.map((item) => <span key={item} className="eyebrow text-muted-ink">{item}</span>)}
          <span className="eyebrow text-terracotta">West Delhi · India</span>
        </div>
      </div>

      <ToothLab />
      <TreatmentIndex />
      <TrustStrip />
      <ClinicPlaceholders />
      <RealCases />
      <VisitSection />
      <AppointmentForm />
    </main>
  );
}
