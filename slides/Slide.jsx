import React from "react";
import { SketchFilter } from "../components/core/SketchFilter.jsx";
import { Stamp } from "../components/wireframe/Stamp.jsx";

/** The napkin a slide is drawn on: fixed 1280x720, quilted, stamped, numbered. */
export function Slide({ number, stamp = "Not final", pad = 64, children, style }) {
  return (
    <div className="sk-napkin-sheet" style={{
      position: "relative", width: 1280, height: 720, boxSizing: "border-box",
      padding: pad, overflow: "hidden", borderRadius: 4, ...style,
    }}>
      <SketchFilter />
      {stamp && <span style={{ position: "absolute", top: 34, right: 44, zIndex: 4 }}><Stamp>{stamp}</Stamp></span>}
      {children}
      <div style={{ position: "absolute", left: pad, bottom: 26, display: "flex", alignItems: "center", gap: 12 }}>
        <img src="../assets/logo.svg" alt="" width="26" style={{ opacity: 0.65 }} />
        <span style={{ font: "var(--type-caption)", color: "var(--text-muted)" }}>Napkin &middot; concept review</span>
      </div>
      {number !== undefined && (
        <span style={{ position: "absolute", right: pad, bottom: 26, font: "var(--type-data)", color: "var(--text-muted)" }}>{number}</span>
      )}
    </div>
  );
}
