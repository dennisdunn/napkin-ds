import React from "react";
import { Slide } from "./Slide.jsx";
import { Heading } from "../components/core/Heading.jsx";

const ITEMS = [
  ["Where we are", "what shipped since the last review"],
  ["The three screens", "overview, job detail, capture"],
  ["Open questions", "four decisions we need from you"],
  ["Next two weeks", "what we'll draw next"],
];

export function AgendaSlide({ items = ITEMS, title = "Agenda" }) {
  return (
    <Slide number="02">
      <Heading level={1} underline>{title}</Heading>
      <ol style={{ listStyle: "none", margin: "44px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 26, maxWidth: 900 }}>
        {items.map(([t, d], i) => (
          <li key={t} style={{ display: "flex", gap: 24, alignItems: "baseline" }}>
            <span style={{
              width: 46, height: 46, flex: "none", display: "grid", placeItems: "center",
              border: "2px solid var(--stroke-ink)", borderRadius: i % 2 ? "var(--radius-b)" : "var(--radius-blob)",
              font: "var(--weight-bold) 22px/1 var(--font-display)", color: "var(--text-heading)",
            }}>{i + 1}</span>
            <span>
              <span style={{ display: "block", font: "var(--weight-bold) 30px/1.2 var(--font-display)", color: "var(--text-heading)" }}>{t}</span>
              <span style={{ font: "var(--type-body)", fontSize: "var(--text-md)", color: "var(--text-muted)" }}>{d}</span>
            </span>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
