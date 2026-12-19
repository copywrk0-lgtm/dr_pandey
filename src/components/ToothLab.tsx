"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ToothIllustration from "@/components/ToothIllustration";
import { useLanguage } from "@/components/SiteShell";
import { COPY } from "@/lib/constants";

const OptionalTooth3D = dynamic(() => import("@/components/Tooth3D"), {
  ssr: false,
  loading: () => <div className="flex min-h-[380px] items-center justify-center text-xs text-muted-ink">Preparing 3D study…</div>,
});

type Stage = "decayed" | "filled" | "crowned";

const stageStops = [
  { id: "decayed" as const, progress: 0, caption: "A tooth with decay or damaged enamel." },
  { id: "filled" as const, progress: 0.33, caption: "The affected area is cleaned and restored." },
  { id: "crowned" as const, progress: 0.66, caption: "A crown protects and restores the tooth." },
];

export default function ToothLab() {
  const { language } = useLanguage();
  const c = COPY[language];
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [p, setP] = useState(0);
  const [shade, setShade] = useState(35);
  const [show3D, setShow3D] = useState(false);
  const enabled3D = process.env.NEXT_PUBLIC_ENABLE_3D_TOOTH === "true";

  const activeStage: Stage = p < 0.33 ? "decayed" : p < 0.66 ? "filled" : "crowned";
  const stages: { id: Stage; label: string; number: string }[] = [
    { id: "decayed", label: language === "hi" ? "क्षय" : "Decay", number: "01" },
    { id: "filled", label: language === "hi" ? "भरा हुआ" : "Cleaned & filled", number: "02" },
    { id: "crowned", label: language === "hi" ? "क्राउन" : "Crowned", number: "03" },
  ];
  const captions = language === "hi"
    ? [
        "दाँत में क्षय या इनेमल को नुकसान।",
        "प्रभावित हिस्से को साफ़ करके रिस्टोर किया जाता है।",
        "क्राउन दाँत को सुरक्षा और मजबूती देता है।",
      ]
    : stageStops.map((item) => item.caption);
  const activeIndex = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=400%",
      pin: section.querySelector<HTMLElement>(".tooth-lab-pin"),
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setP(self.progress),
    });

    scrollTriggerRef.current = trigger;
    setP(trigger.progress);

    return () => {
      trigger.kill();
      scrollTriggerRef.current = null;
    };
  }, []);

  const scrollToStage = (progress: number) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger) return;
    const destination = trigger.start + (trigger.end - trigger.start) * progress;
    window.scrollTo({ top: destination, behavior: "smooth" });
  };

  return (
    <section
      id="tooth-lab"
      ref={sectionRef}
      className="border-y border-hairline"
    >
      <div className="tooth-lab-pin flex min-h-screen items-center py-10 md:py-14">
        <div className="section-wrap w-full">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow text-terracotta">{c.labKicker}</p>
              <h2 className="display-font mt-4 text-5xl leading-[.98] sm:text-6xl">{c.labTitle}</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-muted-ink">{c.labIntro}</p>

              <div className="mt-10 border-t border-hairline">
                {stages.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToStage(stageStops[i].progress)}
                    className={`flex w-full items-center justify-between border-b border-hairline py-4 text-left text-sm ${activeStage === item.id ? "font-semibold" : "text-muted-ink"}`}
                    aria-pressed={activeStage === item.id}
                  >
                    <span>
                      <span className="plate-number mr-4 text-[10px] text-terracotta">{item.number}</span>
                      {item.label}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <label htmlFor="shade" className="mb-3 flex justify-between text-xs">
                  <span>{c.shade}</span>
                  <span className="plate-number">{shade}%</span>
                </label>
                <input
                  id="shade"
                  type="range"
                  min="0"
                  max="100"
                  value={shade}
                  onChange={(e) => setShade(Number(e.target.value))}
                  className="w-full accent-[#C8553D]"
                />
                <p className="mt-2 text-[10px] leading-5 text-muted-ink">{c.shadeNote}</p>
              </div>
            </div>

            <div className="tooth-stage relative min-h-[420px] overflow-hidden border border-hairline p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-muted-ink">Fig. 01 / Tooth cross-section</span>
                {enabled3D && (
                  <button
                    onClick={() => setShow3D(!show3D)}
                    className="border border-hairline px-3 py-2 text-[9px] font-semibold uppercase tracking-widest"
                  >
                    {show3D ? "2D illustration" : "3D view"}
                  </button>
                )}
              </div>

              <div
                className="mx-auto mt-4 max-w-[470px]"
                style={{ filter: `brightness(${0.92 + shade / 100 * 0.18})` }}
              >
                {show3D && enabled3D
                  ? <OptionalTooth3D stage={activeStage} />
                  : <ToothIllustration stage={activeStage} />}
              </div>

              <p className="mt-2 min-h-10 border-t border-hairline pt-4 text-xs leading-6 text-muted-ink" aria-live="polite">
                {captions[activeIndex]}
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                {stages.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToStage(stageStops[i].progress)}
                    aria-pressed={activeStage === item.id}
                    className={`px-3 py-2 text-[9px] font-semibold uppercase tracking-widest ${activeStage === item.id ? "bg-ink text-enamel" : "border border-hairline text-muted-ink"}`}
                  >
                    <span className="mr-2 text-terracotta">{item.number}</span>{item.label}
                  </button>
                ))}
              </div>

              {/* REMOVE DEBUG */}
              <output className="absolute right-3 top-3 z-10 bg-white/90 px-2 py-1 font-mono text-[10px] text-muted-ink" aria-label="Scroll progress">
                p = {p.toFixed(2)}
              </output>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
