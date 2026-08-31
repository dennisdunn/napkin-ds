import React from "react";

const LIGHTS = {
  stop: { color: "var(--status-stop)", wash: "var(--status-stop-wash)", word: "Blocked" },
  caution: { color: "var(--status-caution)", wash: "var(--status-caution-wash)", word: "At risk" },
  go: { color: "var(--status-go)", wash: "var(--status-go-wash)", word: "On track" },
};

/** A drawn traffic light. The only place in the system where hue, not ink, carries meaning. */
export function StatusDot({ status = "go", label, size = 12, showLabel = false, style, ...rest }) {
  const l = LIGHTS[status] || LIGHTS.go;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", ...style }} {...rest}>
      <span aria-hidden="true" style={{
        width: size, height: size, flex: "none",
        background: l.wash, border: `2px solid ${l.color}`,
        borderRadius: "52% 48% 46% 54% / 47% 53% 47% 53%",
      }} />
      {(showLabel || label) && (
        <span style={{ font: "var(--type-body)", color: "var(--text-body)" }}>{label || l.word}</span>
      )}
    </span>
  );
}
