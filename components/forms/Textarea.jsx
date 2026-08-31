import React from "react";

export function Textarea({ rows = 4, invalid = false, disabled = false, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const border = invalid ? "var(--pen-red)" : focus ? "var(--state-focus)" : "var(--stroke-ink)";
  return (
    <textarea
      rows={rows} disabled={disabled}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={{
        width: "100%", boxSizing: "border-box", resize: "vertical",
        padding: "var(--space-4)",
        background: disabled ? "var(--surface-fill)" : "var(--surface-card)",
        color: "var(--text-body)", font: "var(--type-body)",
        border: `var(--border-1) solid ${border}`,
        borderRadius: "var(--radius-a)", outline: "none",
        boxShadow: focus ? "2px 2px 0 var(--state-focus)" : "none",
        ...style,
      }}
      {...rest}
    />
  );
}
