import React from "react";
import { Slide } from "./Slide.jsx";

export function BigQuoteSlide({
  quote = "We stopped losing an afternoon a week to status questions.",
  attribution = "Studio lead, second interview",
  caption = "Quote to be confirmed before this deck goes external",
}) {
  return (
    <Slide number="04" pad={96}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1000 }}>
        <span style={{ font: "var(--weight-bold) 120px/0.6 var(--font-display)", color: "var(--ink-4)" }}>&ldquo;</span>
        <p style={{ font: "var(--weight-bold) 56px/1.25 var(--font-display)", color: "var(--text-heading)", margin: "6px 0 0", textWrap: "pretty" }}>{quote}</p>
        <p style={{ font: "var(--type-body)", fontSize: "var(--text-lg)", color: "var(--text-body)", marginTop: 30 }}>&mdash; {attribution}</p>
        <p style={{ font: "var(--type-caption)", color: "var(--text-muted)", marginTop: 6 }}>{caption}</p>
      </div>
    </Slide>
  );
}
