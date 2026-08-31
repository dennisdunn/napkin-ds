import React from "react";

/** Scribbled body copy: wavy ink lines standing in for a paragraph. */
export function TextLines({ lines = 3, width = "100%", lastWidth = "62%", gap = 11, tone = "soft", style, ...rest }) {
  const stroke = tone === "ink" ? "var(--ink-3)" : "var(--stroke-soft)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap, width, ...style }} aria-hidden="true" {...rest}>
      {Array.from({ length: lines }).map((_, i) => (
        <svg key={i} height="7" width={i === lines - 1 ? lastWidth : "100%"} viewBox="0 0 300 7" preserveAspectRatio="none" style={{ display: "block" }}>
          <path d="M1 4 C 26 1.5, 52 6.5, 78 4 S 130 1.5, 156 4 S 208 6.5, 234 4 S 286 1.8, 299 4"
            fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}
