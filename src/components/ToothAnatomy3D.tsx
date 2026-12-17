"use client";

import { createElement, useEffect, type CSSProperties } from "react";

const MODEL = "https://grab3d.com/dl/human-tooth/human-tooth-light.glb";
const POSTER = "https://grab3d.com/m/human-tooth/human-tooth-3d-model.webp";

const parts = [
  ["01", "Enamel", "The translucent, mineral-rich outer shield."],
  ["02", "Dentin", "The resilient layer beneath the enamel."],
  ["03", "Pulp chamber", "The living centre of the tooth."],
  ["04", "Pulp horns", "Extensions of the pulp into the crown."],
  ["05", "Root canals", "Channels carrying vessels and nerves."],
  ["06", "Nerve fibres", "Sensory pathways within the pulp."],
  ["07", "Blood vessels", "The tooth's internal nutrient supply."],
  ["08", "Gingiva", "Protective tissue framing the tooth."],
  ["09", "Crown", "The visible, functional surface."],
  ["10", "Roots", "The anchors beneath the gumline."],
] as const;

export default function ToothAnatomy3D() {
  useEffect(() => {
    if (document.querySelector('script[data-tooth-anatomy-viewer="true"]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
    script.dataset.toothAnatomyViewer = "true";
    document.head.appendChild(script);
  }, []);

  const viewerStyle = {
    display: "block",
    width: "100%",
    height: "100%",
    background: "transparent",
    "--poster-color": "transparent",
  } as CSSProperties;

  return (
    <section className="tooth-masterpiece" aria-label="Interactive healthy tooth anatomy">
      <div className="tooth-masterpiece-topline">
        <span>THE ANATOMY OF A HEALTHY TOOTH</span>
        <span>PLATE 01 <i>—</i> 10 STRUCTURES</span>
      </div>
      <div className="tooth-masterpiece-stage">
        <div className="tooth-masterpiece-aura" />
        <div className="tooth-masterpiece-orbit tooth-masterpiece-orbit-one" />
        <div className="tooth-masterpiece-orbit tooth-masterpiece-orbit-two" />
        <img className="tooth-masterpiece-poster" src={POSTER} alt="Detailed anatomical cutaway of a healthy human molar, showing enamel, dentin, pulp, nerves, blood vessels and roots." />
        {createElement("model-viewer", {
          src: MODEL,
          poster: POSTER,
          alt: "Interactive high-detail 3D anatomical cutaway of a healthy human molar with enamel, dentin, pulp chamber, nerves, blood vessels and roots.",
          "camera-controls": true,
          "auto-rotate": true,
          "auto-rotate-delay": "1200",
          "rotation-per-second": "8deg",
          "interaction-prompt": "none",
          "loading": "eager",
          "reveal": "auto",
          "shadow-intensity": "1",
          "shadow-softness": "1",
          "exposure": "1.12",
          "tone-mapping": "aces",
          "environment-image": "neutral",
          "touch-action": "pan-y",
          "camera-orbit": "0deg 72deg auto",
          "field-of-view": "26deg",
          style: viewerStyle,
        })}
        <div className="tooth-masterpiece-caption">
          <span>ANATOMICAL STUDY</span>
          <span>ROTATE TO EXPLORE <b>↗</b></span>
        </div>
        <div className="tooth-callout tooth-callout-enamel"><i>01</i><span>ENAMEL</span></div>
        <div className="tooth-callout tooth-callout-dentin"><i>02</i><span>DENTIN</span></div>
        <div className="tooth-callout tooth-callout-pulp"><i>03</i><span>PULP</span></div>
        <div className="tooth-callout tooth-callout-root"><i>04</i><span>ROOT CANALS</span></div>
      </div>
      <div className="tooth-masterpiece-legend">
        <div className="tooth-masterpiece-legend-head">
          <span>INSIDE THE TOOTH</span>
          <span>SELECT A STRUCTURE TO UNDERSTAND ITS ROLE</span>
        </div>
        <div className="tooth-masterpiece-parts">
          {parts.map(([number, name, detail]) => (
            <div className="tooth-masterpiece-part" key={number}>
              <span>{number}</span>
              <div><strong>{name}</strong><p>{detail}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="tooth-masterpiece-foot">
        <span>HUMAN MOLAR · LONGITUDINAL SECTION</span>
        <a href="https://grab3d.com/models/anatomy/human-tooth/" target="_blank" rel="noreferrer">3D ASSET · CC0 PUBLIC DOMAIN ↗</a>
      </div>
      <p className="tooth-masterpiece-note">Illustrative anatomy for patient education. Individual anatomy and treatment needs vary.</p>
    </section>
  );
}
