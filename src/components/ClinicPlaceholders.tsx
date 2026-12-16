"use client";

import { COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function ClinicPlaceholders() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <section className="border-y border-hairline py-20 md:py-28">
      <div className="section-wrap grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow text-terracotta">Fig. 04 / Profile</p>
          <h2 className="display-font mt-4 text-5xl">{c.doctor}</h2>
          <div className="mt-7 aspect-[4/3] border border-dashed border-hairline bg-surface p-5">
            <div className="flex h-full flex-col justify-between">
              <span className="annotation">Portrait placeholder</span>
              <div><p className="display-font text-3xl">{"{{DOCTOR_NAME}}"}</p><p className="mt-2 text-xs text-muted-ink">{"{{DOCTOR_QUALIFICATIONS}}"}</p></div>
              <p className="annotation">Replace with clinic-approved details and photo</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-ink">{c.doctorIntro}</p>
        </div>
        <div>
          <p className="eyebrow text-terracotta">Fig. 05 / Premises</p>
          <h2 className="display-font mt-4 text-5xl">{c.clinic}</h2>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {["{{CLINIC_PHOTO_1}}", "{{CLINIC_PHOTO_2}}"].map((label) => <div key={label} className="case-placeholder flex aspect-[4/3] items-end border border-dashed border-hairline p-3"><span className="annotation">{label}</span></div>)}
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-ink">{c.clinicIntro}</p>
        </div>
      </div>
    </section>
  );
}
