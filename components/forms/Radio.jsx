import React from "react";

export function Radio({ checked, name, value, label, disabled = false, onChange, style, ...rest }) {
  return (
    <label style={{ display: "inline-flex", gap: "var(--space-3)", alignItems: "center", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} />
      <span style={{
        width: 20, height: 20, flex: "none", display: "grid", placeItems: "center",
        border: "var(--border-1) solid var(--stroke-ink)",
        borderRadius: "48% 52% 47% 53% / 53% 48% 52% 47%",
        background: "var(--surface-card)",
      }}>
        {checked && <span style={{ width: 10, height: 10, background: "var(--ink-1)", borderRadius: "52% 48% 55% 45% / 45% 55% 48% 52%" }} />}
      </span>
      {label && <span style={{ font: "var(--type-body)", color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}
