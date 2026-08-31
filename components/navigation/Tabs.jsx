import React from "react";

export function Tabs({ items = [], value, defaultValue, onChange, style, ...rest }) {
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && (items[0].value || items[0])));
  const current = controlled ? value : inner;
  const pick = (v) => { if (!controlled) setInner(v); onChange && onChange(v); };
  return (
    <div role="tablist" style={{ display: "flex", gap: "var(--space-5)", borderBottom: "var(--border-1) solid var(--stroke-soft)", ...style }} {...rest}>
      {items.map((it) => {
        const v = it.value || it;
        const label = it.label || it;
        const on = v === current;
        return (
          <button key={v} role="tab" aria-selected={on} onClick={() => pick(v)}
            style={{
              border: 0, background: "transparent", cursor: "pointer",
              padding: "0 2px var(--space-3)", marginBottom: -2,
              font: "var(--type-label)", fontSize: "var(--text-sm)",
              color: on ? "var(--text-heading)" : "var(--text-muted)",
              borderBottom: `var(--border-2) solid ${on ? "var(--stroke-ink)" : "transparent"}`,
              display: "flex", alignItems: "center", gap: 6,
            }}>
            {label}
            {it.count !== undefined && <span style={{ font: "var(--type-data)", color: "var(--text-muted)" }}>{it.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
