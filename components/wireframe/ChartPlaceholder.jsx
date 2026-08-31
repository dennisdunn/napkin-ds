import React from "react";

const BARS = [42, 68, 31, 84, 57, 73, 46];
const LINE = "M2 46 C 30 40, 42 18, 66 24 S 108 44, 132 30 S 176 8, 202 16 S 250 34, 298 12";

/** A chart that is obviously drawn: no axis labels, no real numbers. */
export function ChartPlaceholder({ kind = "bars", height = 150, label, style, ...rest }) {
  return (
    <div style={{ position: "relative", height, width: "100%", ...style }} {...rest}>
      <svg width="100%" height="100%" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
        <line x1="2" y1="56" x2="298" y2="57" stroke="var(--ink-3)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {kind === "bars" && BARS.map((v, i) => (
          <rect key={i} x={12 + i * 40} y={56 - (v / 100) * 50} width="26" height={(v / 100) * 50}
            fill="var(--ink-wash)" stroke="var(--ink-2)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
        {kind === "line" && (
          <path d={LINE} fill="none" stroke="var(--ink-2)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        )}
        {kind === "area" && (
          <>
            <path d={LINE + " L298 56 L2 56 Z"} fill="var(--ink-wash)" stroke="none" />
            <path d={LINE} fill="none" stroke="var(--ink-2)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </>
        )}
      </svg>
      {label && (
        <span style={{ position: "absolute", top: 0, right: 0, font: "var(--type-caption)", color: "var(--text-muted)" }}>{label}</span>
      )}
    </div>
  );
}
