import React from "react";

export function Divider({ label, tone = "soft", style, ...rest }) {
  const color = tone === "ink" ? "var(--stroke-ink)" : tone === "hair" ? "var(--stroke-hair)" : "var(--stroke-soft)";
  if (!label) {
    return <hr style={{ height: 0, border: 0, borderTop: `var(--border-1) solid ${color}`, margin: "var(--space-5) 0", ...style }} {...rest} />;
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", margin: "var(--space-5) 0", ...style }} {...rest}>
      <span style={{ flex: 1, height: 0, borderTop: `var(--border-1) solid ${color}` }} />
      <span style={{ font: "var(--type-caption)", fontWeight: "var(--weight-bold)", color: "var(--text-muted)", letterSpacing: "var(--tracking-stamp)", textTransform: "uppercase" }}>{label}</span>
      <span style={{ flex: 1, height: 0, borderTop: `var(--border-1) solid ${color}` }} />
    </div>
  );
}
