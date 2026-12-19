 "use client";

import Image from "next/image";
import { useLanguage } from "@/components/SiteShell";
import { COPY } from "@/lib/constants";

export default function DoctorProfile() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <section id="doctor" className="doctor-profile-section border-y border-hairline py-16 md:py-24">
      <div className="section-wrap grid items-center gap-9 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className="doctor-profile-image">
          <Image
            src="/brand/dr-nandlal-pandey-recognition.webp"
            alt="Dr. Nandlal Pandey receiving professional recognition at the Dasana Foundation Summit 2026"
            width={1200}
            height={900}
            sizes="(max-width: 768px) 100vw, 42vw"
            className="h-full w-full object-cover"
          />
          <span>PROFESSIONAL RECOGNITION · 2026</span>
        </div>
        <div>
          <p className="eyebrow text-terracotta">MEET YOUR DENTAL SURGEON</p>
          <h2 className="display-font mt-4 text-5xl leading-[1.02] sm:text-6xl">{c.doctor}</h2>
          <p className="mt-5 text-2xl text-ink">Dr. Nandlal Pandey</p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-clinic-teal">BDS · Dental Surgeon</p>
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted-ink">
            {language === "hi"
              ? "डॉ. नंदलाल पांडे, BDS और डेंटल सर्जन। अपनी दंत समस्या और उपलब्ध उपचार विकल्पों पर चर्चा करने के लिए क्लिनिक से संपर्क करें।"
              : "Dr. Nandlal Pandey is a BDS-qualified dental surgeon. Contact the clinic to discuss your dental concern and the treatment options that may be appropriate after an examination."}
          </p>
        </div>
      </div>
    </section>
  );
}
