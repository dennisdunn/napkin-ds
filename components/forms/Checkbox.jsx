import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Checkbox({ checked, defaultChecked = false, label, hint, disabled = false, onChange, style, ...rest }) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(defaultChecked);
  const on = controlled ? checked : inner;
  return (
    <label
      style={{ display: "inline-flex", gap: "var(--space-3)", alignItems: "flex-start", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}
      {...rest}
    >
      <input type="checkbox" checked={on} disabled={disabled}
        onChange={(e) => { if (!controlled) setInner(e.target.checked); onChange && onChange(e); }}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} />
      <span style={{
        width: 20, height: 20, flex: "none", marginTop: 1, display: "grid", placeItems: "center",
        border: "var(--border-1) solid var(--stroke-ink)", borderRadius: "var(--radius-blob)",
        background: on ? "var(--surface-marked)" : "var(--surface-card)", color: "var(--ink-1)",
      }}>
        {on && <Icon name="check" size={15} />}
      </span>
      <span>
        {label && <span style={{ font: "var(--type-body)", color: "var(--text-body)" }}>{label}</span>}
        {hint && <span style={{ display: "block", font: "var(--type-caption)", color: "var(--text-muted)" }}>{hint}</span>}
      </span>
    </label>
  );
}
