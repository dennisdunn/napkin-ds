import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Input({ icon, size = "md", invalid = false, disabled = false, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = size === "sm" ? "var(--control-h-sm)" : size === "lg" ? "var(--control-h-lg)" : "var(--control-h-md)";
  const border = invalid ? "var(--pen-red)" : focus ? "var(--state-focus)" : "var(--stroke-ink)";
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "var(--space-3)",
      height: h, padding: "0 var(--space-4)",
      background: disabled ? "var(--surface-fill)" : "var(--surface-card)",
      border: `var(--border-1) solid ${border}`,
      borderRadius: "var(--radius-b)",
      boxShadow: focus ? "2px 2px 0 var(--state-focus)" : "none",
      opacity: disabled ? 0.6 : 1,
      transition: "box-shadow var(--dur) var(--ease-sketch)",
      ...style,
    }}>
      {icon && <Icon name={icon} size={16} strokeColor="var(--ink-3)" />}
      <input
        disabled={disabled}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent",
          font: "var(--type-body)", color: "var(--text-body)",
        }}
        {...rest}
      />
    </div>
  );
}
