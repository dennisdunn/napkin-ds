import React from "react";

/** A box with a drawn X — "a picture goes here", explicitly not a picture. */
export function Placeholder({ label, height = 160, width = "100%", shape = "rect", cross = true, style, ...rest }) {
  const radius = shape === "circle" ? "50%" : shape === "blob" ? "var(--radius-blob)" : "var(--radius-b)";
  return (
    <div
      style={{
        position: "relative", width, height,
        background: "var(--surface-placeholder)",
        border: "var(--border-1) solid var(--stroke-soft)",
        borderRadius: radius,
        display: "grid", placeItems: "center", overflow: "hidden",
        ...style,
      }}
      {...rest}
    >
      {cross && (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"
          style={{ position: "absolute", inset: 0 }}>
          <path d="M2 3 L98 97 M98 2 L3 98" stroke="var(--ink-4)" strokeWidth="0.6" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {label && (
        <span style={{
          position: "relative", padding: "2px 10px",
          background: "var(--napkin-0)", border: "var(--border-hair) solid var(--stroke-soft)",
          borderRadius: "var(--radius-b)",
          font: "var(--type-caption)", color: "var(--text-muted)",
        }}>{label}</span>
      )}
    </div>
  );
}
