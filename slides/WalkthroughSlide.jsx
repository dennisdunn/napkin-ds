import React from "react";
import { Slide } from "./Slide.jsx";
import { Heading } from "../components/core/Heading.jsx";
import { Placeholder } from "../components/wireframe/Placeholder.jsx";
import { Annotation } from "../components/wireframe/Annotation.jsx";
import { Badge } from "../components/core/Badge.jsx";

export function WalkthroughSlide({ title = "Job detail, walked through" }) {
  const notes = [
    ["1", "Proof sits above the fold — the thing people came for."],
    ["2", "Status and due date read as one line, not two fields."],
    ["3", "Approve and Request changes are the only primary actions."],
    ["4", "Everything else moves into the right-hand column."],
  ];
  return (
    <Slide number="05">
      <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 48, height: "100%", alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <Placeholder label="Job detail screen" height={430} />
          <span style={{ position: "absolute", top: 22, left: -14 }}><Annotation arrow="right" tilt={-3}>1</Annotation></span>
          <span style={{ position: "absolute", bottom: 96, left: -34 }}><Annotation arrow="right" tilt={2}>3</Annotation></span>
        </div>
        <div>
          <Heading level={1}>{title}</Heading>
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "flex", flexDirection: "column", gap: 18 }}>
            {notes.map(([n, t]) => (
              <li key={n} style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
                <span style={{ font: "var(--weight-bold) 22px/1 var(--font-display)", color: "var(--pen-red)" }}>{n}</span>
                <span style={{ font: "var(--type-body)", fontSize: "var(--text-md)", color: "var(--text-body)" }}>{t}</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 26 }}><Badge tone="caution">Interaction not drawn yet</Badge></div>
        </div>
      </div>
    </Slide>
  );
}
