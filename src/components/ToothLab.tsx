 "use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/SiteShell";
import { COPY } from "@/lib/constants";

const ToothLabModel = dynamic(() => import("@/components/ToothLabModel"), {
  ssr: false,
  loading: () => <div className="flex h-[390px] items-center justify-center text-xs text-muted-ink">Preparing anatomical model…</div>,
});

type Stage = "healthy" | "decay" | "filled" | "crowned";
const stages: { id: Stage; progress: number; en: string; hi: string }[] = [
  { id: "healthy", progress: 0, en: "Healthy", hi: "स्वस्थ" },
  { id: "decay", progress: 0.2, en: "Decay", hi: "क्षय" },
  { id: "filled", progress: 0.45, en: "Cleaned & filled", hi: "साफ़ और भराई" },
  { id: "crowned", progress: 0.7, en: "Crowned", hi: "क्राउन" },
];

const captions = {
  en: [
    "Healthy enamel protects the tooth and its inner structures.",
    "Brown and yellow staining spreads from the grooves. A small cavity forms and the enamel becomes less glossy.",
    "The decayed area is cleaned and restored with a tooth-coloured filling.",
    "A ceramic crown lowers into place to cover and protect the restored tooth.",
  ],
  hi: [
    "स्वस्थ इनेमल दाँत और उसकी अंदरूनी संरचनाओं की रक्षा करता है।",
    "खाँचों से भूरा और पीला दाग फैलता है। छोटी कैविटी बनती है और इनेमल की चमक कम होती है।",
    "क्षय वाले हिस्से को साफ़ करके दाँत के रंग की फिलिंग से भरा जाता है।",
    "सिरेमिक क्राउन नीचे आकर भरे हुए दाँत को ढकता और सुरक्षित करता है।",
  ],
};

export default function ToothLab() {
  const { language } = useLanguage();
  const c = COPY[language];
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [shade, setShade] = useState(35);
  const stageIndex = progress < 0.2 ? 0 : progress < 0.45 ? 1 : progress < 0.7 ? 2 : 3;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: window.matchMedia("(min-width: 768px)").matches ? "top top" : "top 72%",
      end: window.matchMedia("(min-width: 768px)").matches ? "+=360%" : "bottom bottom",
      pin: window.matchMedia("(min-width: 768px)").matches ? section.querySelector<HTMLElement>(".tooth-lab-pin") : false,
      scrub: 0.55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setProgress(self.progress),
    });
    triggerRef.current = trigger;
    setProgress(trigger.progress);
    return () => {
      trigger.kill();
      triggerRef.current = null;
    };
  }, []);

  const goToStage = (target: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const top = trigger.start + (trigger.end - trigger.start) * target;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="tooth-lab" ref={sectionRef} className="tooth-lab-section border-y border-hairline">
      <div className="tooth-lab-pin flex min-h-screen items-center py-8 md:py-12">
        <div className="section-wrap w-full">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-terracotta">{c.labKicker}</p>
              <h2 className="display-font mt-3 text-5xl leading-[.98] sm:text-6xl">{c.labTitle}</h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-muted-ink">{c.labIntro}</p>
          </div>
          <div className="grid items-center gap-7 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
            <div className="order-2 lg:order-1">
              <p className="eyebrow text-muted-ink">PROGRESSION / {String(stageIndex + 1).padStart(2, "0")} — 04</p>
              <div className="mt-4 border-t border-hairline">
                {stages.map((stage, index) => (
                  <button key={stage.id} type="button" onClick={() => goToStage(stage.progress)}
                    aria-pressed={stageIndex === index}
                    className={`flex w-full items-center justify-between gap-3 border-b border-hairline py-4 text-left text-sm transition-colors ${stageIndex === index ? "font-semibold text-ink" : "text-muted-ink hover:text-ink"}`}>
                    <span><span className="plate-number mr-4 text-[10px] text-clinic-teal">{String(index + 1).padStart(2, "0")}</span>{language === "hi" ? stage.hi : stage.en}</span>
                    <span aria-hidden="true" className={stageIndex === index ? "text-clinic-teal" : ""}>↗</span>
                  </button>
                ))}
              </div>
              <p className="mt-5 min-h-[66px] text-sm leading-7 text-muted-ink" aria-live="polite">{captions[language][stageIndex]}</p>
              <div className="mt-6">
                <label htmlFor="tooth-shade" className="mb-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-ink">
                  <span>{c.shade}</span><span>{shade}%</span>
                </label>
                <input id="tooth-shade" type="range" min="0" max="100" value={shade} onChange={(event) => setShade(Number(event.target.value))} className="w-full accent-[#0E7C86]" />
                <p className="mt-2 text-[10px] leading-5 text-muted-ink">{c.shadeNote}</p>
              </div>
            </div>
            <div className="order-1 lg:order-2 overflow-hidden border border-hairline bg-white">
              <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
                <span className="eyebrow text-muted-ink">ANATOMICAL STUDY / MOLAR</span>
                <span className="plate-number text-clinic-teal">p = {progress.toFixed(2)}</span>
              </div>
              <div className="tooth-lab-model" style={{ filter: `brightness(${0.94 + shade / 100 * 0.12})` }}>
                <ToothLabModel progress={progress} />
              </div>
              <div className="flex flex-wrap gap-2 border-t border-hairline px-4 py-3">
                {stages.map((stage, index) => (
                  <button key={stage.id} type="button" onClick={() => goToStage(stage.progress)} aria-label={`Go to ${stage.en} stage`}
                    className={`h-1.5 flex-1 min-w-8 rounded-full transition-colors ${index <= stageIndex ? "bg-clinic-teal" : "bg-hairline"}`} />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-5 text-[9px] leading-5 text-muted-ink">Educational illustration only. Actual tooth anatomy, diagnosis and treatment vary from person to person.</p>
        </div>
      </div>
    </section>
  );
}
