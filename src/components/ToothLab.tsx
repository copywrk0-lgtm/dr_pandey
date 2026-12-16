"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import ToothIllustration from "@/components/ToothIllustration";
import { useLanguage } from "@/components/SiteShell";
import { COPY } from "@/lib/constants";

const OptionalTooth3D = dynamic(() => import("@/components/Tooth3D"), {
  ssr: false,
  loading: () => <div className="flex min-h-[380px] items-center justify-center text-xs text-muted-ink">Preparing 3D study…</div>,
});

type Stage = "decayed" | "filled" | "crowned";
export default function ToothLab() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [stage, setStage] = useState<Stage>("decayed");
  const [tab, setTab] = useState<"RCT" | "Implant" | "Crown">("RCT");
  const [shade, setShade] = useState(35);
  const [show3D, setShow3D] = useState(false);
  const enabled3D = process.env.NEXT_PUBLIC_ENABLE_3D_TOOTH === "true";

  const stages: { id: Stage; label: string; number: string }[] = [
    { id: "decayed", label: language === "hi" ? "क्षय" : "Decay", number: "01" },
    { id: "filled", label: language === "hi" ? "भरा हुआ" : "Cleaned & filled", number: "02" },
    { id: "crowned", label: language === "hi" ? "क्राउन" : "Crowned", number: "03" },
  ];
  return (
    <section id="tooth-lab" className="border-y border-hairline py-20 md:py-28">
      <div className="section-wrap">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow text-terracotta">{c.labKicker}</p>
            <h2 className="display-font mt-4 text-5xl leading-[.98] sm:text-6xl">{c.labTitle}</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted-ink">{c.labIntro}</p>
            <div className="mt-10 border-t border-hairline">
              {(["RCT", "Implant", "Crown"] as const).map((item, i) => (
                <button key={item} onClick={() => { setTab(item); setStage(item === "Crown" ? "crowned" : item === "RCT" ? "filled" : "decayed"); }} className={`flex w-full items-center justify-between border-b border-hairline py-4 text-left text-sm ${tab === item ? "font-semibold" : "text-muted-ink"}`} aria-pressed={tab === item}>
                  <span><span className="plate-number mr-4 text-[10px] text-terracotta">0{i + 1}</span>{item === "RCT" ? "Root canal treatment" : item === "Implant" ? "Dental implant" : "Dental crown"}</span><span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="mt-8">
              <label htmlFor="shade" className="mb-3 flex justify-between text-xs"><span>{c.shade}</span><span className="plate-number">{shade}%</span></label>
              <input id="shade" type="range" min="0" max="100" value={shade} onChange={(e) => setShade(Number(e.target.value))} className="w-full accent-[#C8553D]" />
              <p className="mt-2 text-[10px] leading-5 text-muted-ink">{c.shadeNote}</p>
            </div>
          </div>
          <div className="tooth-stage relative min-h-[420px] overflow-hidden border border-hairline p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow text-muted-ink">Fig. 01 / Tooth cross-section</span>
              {enabled3D && <button onClick={() => setShow3D(!show3D)} className="border border-hairline px-3 py-2 text-[9px] font-semibold uppercase tracking-widest">{show3D ? "2D illustration" : "3D view"}</button>}
            </div>
            <div className="mx-auto mt-4 max-w-[470px]" style={{ filter: `brightness(${0.92 + shade / 100 * 0.18})` }}>
              {show3D && enabled3D ? <OptionalTooth3D stage={stage} /> : <ToothIllustration stage={stage} />}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 border-t border-hairline pt-4">
              {stages.map((item) => (
                <button key={item.id} onClick={() => setStage(item.id)} aria-pressed={stage === item.id} className={`px-3 py-2 text-[9px] font-semibold uppercase tracking-widest ${stage === item.id ? "bg-ink text-enamel" : "border border-hairline text-muted-ink"}`}>
                  <span className="mr-2 text-terracotta">{item.number}</span>{item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
