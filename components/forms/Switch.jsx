import React from "react";

export function Switch({ checked, defaultChecked = false, label, disabled = false, onChange, style, ...rest }) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(defaultChecked);
  const on = controlled ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    if (!controlled) setInner(!on);
    onChange && onChange(!on);
  };
  return (
    <label onClick={toggle} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
      <span role="switch" aria-checked={on} style={{
        width: 46, height: 26, flex: "none", padding: 2, display: "flex", alignItems: "center",
        justifyContent: on ? "flex-end" : "flex-start",
        border: "var(--border-1) solid var(--stroke-ink)",
        borderRadius: "var(--radius-pill)",
        background: on ? "var(--surface-marked)" : "var(--surface-fill)",
        transition: "background var(--dur) var(--ease-sketch)",
      }}>
        <span style={{ width: 20, height: 20, background: "var(--ink-1)", borderRadius: "52% 48% 46% 54% / 47% 53% 47% 53%" }} />
      </span>
      {label && <span style={{ font: "var(--type-body)", color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}
