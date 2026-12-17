"use client";

import { createElement, useEffect, type CSSProperties } from "react";

const MODEL = "https://cdn.mint.gg/owned-artifacts/002ed827cd6439fdb27caba836e6843e84e38e99fe0fb8d06afdb19b6aef79d6";
const POSTER = "https://mint.gg/free-3d-models/png/tooth-cross-section-model.png?v=2026-12-08";

const parts = [
  ["01", "Enamel", "Hard outer shell that protects the crown."],
  ["02", "Dentin", "Dense layer beneath enamel, surrounding the pulp."],
  ["03", "Pulp chamber", "Central space containing living soft tissue."],
  ["04", "Pulp horns", "Extensions of the pulp into the crown."],
  ["05", "Root canals", "Channels carrying pulp tissue through each root."],
  ["06", "Nerve fibres", "Sensory fibres within the pulp."],
  ["07", "Blood vessels", "Bring oxygen and nutrients to the pulp."],
  ["08", "Gingiva", "Gum tissue around the neck of the tooth."],
  ["09", "Crown", "Visible part of the tooth above the gumline."],
  ["10", "Roots", "Anchor the tooth within its socket."],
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
          alt: "High-detail cutaway 3D model of a healthy human molar showing enamel, dentin, pulp chamber, pulp horns, root canals, nerves, blood vessels, roots and gum tissue.",
          "camera-controls": true,
          "auto-rotate": true,
          "auto-rotate-delay": "900",
          "rotation-per-second": "10deg",
          "interaction-prompt": "none",
          "loading": "eager",
          "reveal": "auto",
          "poster": POSTER,
          "alt": "High-detail cutaway 3D model of a healthy human molar showing enamel, dentin, pulp chamber, pulp horns, root canals, nerves, blood vessels, roots and gum tissue.",
          "shadow-intensity": "0.65",
          "shadow-softness": "0.9",
          "exposure": "1.05",
          "tone-mapping": "aces",
          "environment-image": "neutral",
          "touch-action": "pan-y",
          style: viewerStyle,
        })}
        <span className="tooth-anatomy-drag">DRAG TO ROTATE <i>·</i> SCROLL TO ZOOM</span>
      </div>
      <div className="tooth-anatomy-key-head">
        <span>ANATOMY KEY</span>
        <span>10 STRUCTURES</span>
      </div>
      <div className="tooth-anatomy-key">
        {parts.map(([number, name, detail]) => (
          <div className="tooth-anatomy-part" key={number}>
            <span className="tooth-anatomy-number">{number}</span>
            <div><strong>{name}</strong><p>{detail}</p></div>
          </div>
        ))}
      </div>
      <div className="tooth-anatomy-foot">
        <span>HEALTHY MOLAR / LONGITUDINAL CUTAWAY</span>
        <a href="https://grab3d.com/models/anatomy/human-tooth/" target="_blank" rel="noreferrer">MODEL DETAILS · CC0 ↗</a>
      </div>
      <p className="tooth-anatomy-note">Educational anatomical visualisation. Natural tooth anatomy varies between individuals; this model is not a diagnostic image.</p>
    </div>
  );
}
