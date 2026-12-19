"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/constants";

const slides = [
  {
    eyebrow: "DR. PANDEY'S DENTAL HOSPITAL · UTTAM NAGAR",
    title: "A healthier smile starts with the right care.",
    description: "Explore thoughtful dental care, from routine check-ups to restorative and cosmetic treatments.",
    action: "Explore treatments",
    href: "#treatments",
    tag: "CARE THAT STARTS WITH A CONVERSATION",
    visual: "tooth",
    visualTitle: "YOUR SMILE",
    visualSub: "A little care goes a long way.",
  },
  {
    eyebrow: "MEET YOUR DENTAL SURGEON",
    title: "Care led by Dr. Nandlal Pandey.",
    description: "BDS · Dental Surgeon. Get clear guidance and discuss the treatment options suited to your dental needs.",
    action: "Call the clinic",
    href: CONTACT.call,
    tag: "BDS · DENTAL SURGEON",
    visual: "doctor",
    visualTitle: "DR. NANDLAL PANDEY",
    visualSub: "BDS · Dental Surgeon",
  },
  {
    eyebrow: "YOUR NEIGHBOURHOOD DENTAL HOSPITAL",
    title: "Dental care, close to home.",
    description: "Visit us in Uttam Nagar, West Delhi. Open every day, 9:30 AM – 10:30 PM.",
    action: "Get directions",
    href: CONTACT.directions,
    tag: "MON–SUN · 9:30 AM – 10:30 PM",
    visual: "visit",
    visualTitle: "UTTAM NAGAR",
    visualSub: "West Delhi · New Delhi",
  },
];

function ToothMark() {
  return (
    <svg viewBox="0 0 240 260" role="img" aria-label="Illustrated tooth" className="promo-tooth">
      <defs>
        <linearGradient id="promoToothFill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fffefa" />
          <stop offset="1" stopColor="#d9c8b2" />
        </linearGradient>
      </defs>
      <path d="M120 22C91 3 49 15 34 49 17 88 44 130 57 165c12 34 13 76 34 78 19 2 16-54 31-56 17-2 13 56 34 56 20 0 22-49 34-82 13-37 38-78 16-113-19-31-55-41-86-26Z" fill="url(#promoToothFill)" stroke="#a8876c" strokeWidth="4" />
      <path d="M69 61c18-22 44-23 57-13 17-12 42-7 54 13" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".8" />
      <path d="M81 102c15 13 62 16 81-1" fill="none" stroke="#c9b49b" strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

export default function PromoCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[active];

  return (
    <section
      className="promo-carousel"
      aria-label="Dr. Pandey's Dental Hospital highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="promo-carousel-inner">
        <div className="promo-copy" key={active}>
          <p className="promo-eyebrow">{slide.eyebrow}</p>
          <p className="promo-index">0{active + 1} <span>/ 03</span></p>
          <h2>{slide.title}</h2>
          <p className="promo-description">{slide.description}</p>
          <a className="promo-action" href={slide.href} target={slide.href.startsWith("http") ? "_blank" : undefined} rel={slide.href.startsWith("http") ? "noreferrer" : undefined}>{slide.action} <span>↗</span></a>
          <p className="promo-tag">{slide.tag}</p>
        </div>

        <div className={`promo-art promo-art-${slide.visual}`} aria-hidden="true">
          <div className="promo-art-orbit promo-art-orbit-one" />
          <div className="promo-art-orbit promo-art-orbit-two" />
          {slide.visual === "tooth" && <ToothMark />}
          {slide.visual === "doctor" && <div className="promo-doctor-seal"><span>DR.</span><strong>NP</strong><small>BDS</small></div>}
          {slide.visual === "visit" && <div className="promo-location-mark"><span>⌖</span><strong>WEST<br />DELHI</strong></div>}
          <div className="promo-art-caption"><strong>{slide.visualTitle}</strong><span>{slide.visualSub}</span></div>
          <span className="promo-art-number">DP / 2026</span>
        </div>

        <div className="promo-controls">
          <div className="promo-dots" aria-label="Choose banner">
            {slides.map((item, index) => (
              <button key={item.visual} type="button" onClick={() => setActive(index)} aria-label={`Show banner ${index + 1}`} aria-current={active === index ? "true" : undefined} />
            ))}
          </div>
          <div className="promo-arrows">
            <button type="button" onClick={() => setActive((active + slides.length - 1) % slides.length)} aria-label="Previous banner">←</button>
            <button type="button" onClick={() => setActive((active + 1) % slides.length)} aria-label="Next banner">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
