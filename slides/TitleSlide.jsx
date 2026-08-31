import React from "react";
import { Slide } from "./Slide.jsx";
import { Annotation } from "../components/wireframe/Annotation.jsx";

export function TitleSlide({ title = "Northpoint", subtitle = "Job tracking for small studios", meta = "Concept review &middot; v0.3", note = "working title" }) {
  return (
    <Slide number="01">
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 900 }}>
        <span style={{ font: "var(--type-label)", color: "var(--text-muted)", letterSpacing: "var(--tracking-stamp)", textTransform: "uppercase" }}
          dangerouslySetInnerHTML={{ __html: meta }} />
        <h1 style={{ font: "var(--weight-bold) 112px/1 var(--font-display)", color: "var(--text-heading)", margin: "18px 0 0" }}>{title}</h1>
        <div style={{ width: 320, height: 0, borderTop: "3px solid var(--stroke-ink)", borderRadius: 2, margin: "22px 0 20px" }} />
        <p style={{ font: "var(--weight-regular) var(--text-xl)/1.4 var(--font-ui)", color: "var(--text-body)", margin: 0, maxWidth: "28ch" }}>{subtitle}</p>
        {note && <div style={{ marginTop: 26 }}><Annotation arrow="left">{note}</Annotation></div>}
      </div>
    </Slide>
  );
}
