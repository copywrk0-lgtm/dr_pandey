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
      // General section reveals used throughout the site.
      const sections = gsap.utils.toArray<HTMLElement>("main > section:not(.care-treatments-section)");
      sections.forEach((section) => {
        const targets = section.querySelectorAll<HTMLElement>("h1, h2, .eyebrow, p, .tooth-stage, form, iframe");
        if (!targets.length) return;
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.045,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          },
        );
      });

      // A dedicated, more noticeable reveal for the "Care for every stage" section.
      const careSection = document.querySelector<HTMLElement>(".care-treatments-section");
      if (careSection) {
        const eyebrow = careSection.querySelector<HTMLElement>(".care-heading-row .eyebrow");
        const heading = careSection.querySelector<HTMLElement>(".care-heading-row h2");
        const description = careSection.querySelector<HTMLElement>(".care-heading-row > p");
        const cards = gsap.utils.toArray<HTMLElement>(
          careSection.querySelectorAll(".care-treatment-card"),
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: careSection,
            start: "top 76%",
            once: true,
          },
        });

        if (eyebrow) timeline.fromTo(eyebrow, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" });
        if (heading) timeline.fromTo(heading, { autoAlpha: 0, y: 42, filter: "blur(7px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.95, ease: "power3.out" }, "-=0.28");
        if (description) timeline.fromTo(description, { autoAlpha: 0, x: 28 }, { autoAlpha: 1, x: 0, duration: 0.75, ease: "power2.out" }, "-=0.62");
        if (cards.length) {
          timeline.fromTo(
            cards,
            { autoAlpha: 0, y: 58, scale: 0.94, rotateX: 7, transformPerspective: 900 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.25",
          );
        }
      }
    });

    // Recalculate trigger positions after fonts and layout settle.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refresh);
      context.revert();
    };
  }, []);

  return null;
}
