"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("main > section");
      sections.forEach((section) => {
        const targets = section.querySelectorAll<HTMLElement>("h1, h2, .eyebrow, p, .tooth-stage, form, iframe");
        if (!targets.length) return;
        gsap.fromTo(targets,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.045, ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true } }
        );
      });
    });
    return () => context.revert();
  }, []);
  return null;
}
