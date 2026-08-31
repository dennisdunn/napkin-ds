import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Select({ options = [], size = "md", disabled = false, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = size === "sm" ? "var(--control-h-sm)" : size === "lg" ? "var(--control-h-lg)" : "var(--control-h-md)";
  return (
    <div style={{
      position: "relative", display: "flex", alignItems: "center",
      height: h, background: disabled ? "var(--surface-fill)" : "var(--surface-card)",
      border: `var(--border-1) solid ${focus ? "var(--state-focus)" : "var(--stroke-ink)"}`,
      borderRadius: "var(--radius-b)",
      boxShadow: focus ? "2px 2px 0 var(--state-focus)" : "none",
      opacity: disabled ? 0.6 : 1,
      ...style,
    }}>
      <select
        disabled={disabled}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          appearance: "none", WebkitAppearance: "none",
          flex: 1, height: "100%", border: 0, outline: "none", background: "transparent",
          padding: "0 36px 0 var(--space-4)",
          font: "var(--type-body)", color: "var(--text-body)", cursor: disabled ? "not-allowed" : "pointer",
        }}
        {...rest}
      >
        {options.map((o) => {
          const value = typeof o === "string" ? o : o.value;
          const label = typeof o === "string" ? o : o.label;
          return <option key={value} value={value}>{label}</option>;
        })}
      </select>
      <span style={{ position: "absolute", right: 10, pointerEvents: "none", color: "var(--ink-3)", display: "flex" }}>
        <Icon name="chevron-down" size={16} />
      </span>
    </div>
  );
}
