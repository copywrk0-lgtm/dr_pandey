"use client";

import { createElement, useEffect, type CSSProperties } from "react";

const MODEL = "https://grab3d.com/dl/human-tooth/human-tooth-light.glb";

const anatomy = [
  ["01", "Enamel", "The hard, mineral-rich outer shell protecting the crown."],
  ["02", "Dentin", "The supportive layer beneath enamel, surrounding the pulp."],
  ["03", "Pulp chamber", "The soft central space containing nerves and blood vessels."],
  ["04", "Pulp horns", "Extensions of the pulp that reach toward the crown."],
  ["05", "Root canals", "Narrow channels carrying pulp tissue through the roots."],
  ["06", "Nerve fibres", "Sensory fibres that help the tooth respond to stimuli."],
  ["07", "Blood vessels", "Supply oxygen and nutrients to the living pulp."],
  ["08", "Gingiva", "The gum tissue that surrounds and protects the tooth neck."],
  ["09", "Crown", "The visible part of the tooth above the gumline."],
  ["10", "Roots", "Anchor the tooth within the jawbone."],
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
    <div className="tooth-anatomy-card">
      <div className="tooth-anatomy-heading">
        <div>
          <p className="tooth-anatomy-kicker">INTERACTIVE ANATOMY / 01</p>
          <h2>Inside a healthy tooth</h2>
        </div>
        <span className="tooth-anatomy-quality">3D · HIGH DETAIL</span>
      </div>
      <div className="tooth-anatomy-viewer">
        {createElement("model-viewer", {
          src: MODEL,
          alt: "High-detail 3D cutaway of a healthy human molar showing enamel, dentin, pulp chamber, nerves, blood vessels, roots and surrounding gum tissue.",
          "camera-controls": true,
          "auto-rotate": true,
          "auto-rotate-delay": "800",
          "rotation-per-second": "12deg",
          "interaction-prompt": "none",
          "loading": "eager",
          "reveal": "auto",
          "shadow-intensity": "0.7",
          "shadow-softness": "0.9",
          "exposure": "1.05",
          "tone-mapping": "aces",
          "environment-image": "neutral",
          "touch-action": "pan-y",
          "camera-orbit": "0deg 72deg 2.8m",
          "field-of-view": "28deg",
          style: viewerStyle,
        })}
        <span className="tooth-anatomy-drag">DRAG TO ROTATE · SCROLL TO ZOOM</span>
      </div>
      <div className="tooth-anatomy-key-head">
        <span>ANATOMY KEY</span>
        <span>10 STRUCTURES</span>
      </div>
      <div className="tooth-anatomy-key">
        {anatomy.map(([number, name, detail]) => (
          <div className="tooth-anatomy-part" key={number}>
            <span className="tooth-anatomy-number">{number}</span>
            <div><strong>{name}</strong><p>{detail}</p></div>
          </div>
        ))}
      </div>
      <div className="tooth-anatomy-foot">
        <span>HEALTHY MOLAR / LONGITUDINAL CUTAWAY</span>
        <a href="https://grab3d.com/models/anatomy/human-tooth/" target="_blank" rel="noreferrer">3D MODEL · CC0 ↗</a>
      </div>
      <p className="tooth-anatomy-note">Educational anatomical visualisation. Tooth anatomy varies between individuals; this model is not a diagnostic image.</p>
    </div>
  );
}
