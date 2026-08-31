import React from "react";
import { Icon } from "../core/Icon.jsx";

export function SideNav({ items = [], value, onChange, header, footer, width = "var(--sidebar-w)", style, ...rest }) {
  const [inner, setInner] = React.useState(value ?? (items[0] && items[0].value));
  const current = value !== undefined ? value : inner;
  return (
    <nav style={{
      width, flex: "none", display: "flex", flexDirection: "column", gap: "var(--space-2)",
      padding: "var(--space-5) var(--space-4)",
      borderRight: "var(--border-1) solid var(--stroke-ink)",
      background: "var(--surface-page)", ...style,
    }} {...rest}>
      {header && <div style={{ marginBottom: "var(--space-5)" }}>{header}</div>}
      {items.map((it) => {
        const on = it.value === current;
        return (
          <button key={it.value}
            onClick={() => { if (value === undefined) setInner(it.value); onChange && onChange(it.value); }}
            style={{
              display: "flex", alignItems: "center", gap: "var(--space-3)",
              padding: "8px 10px", cursor: "pointer", textAlign: "left",
              font: "var(--type-body)", fontWeight: on ? "var(--weight-bold)" : "var(--weight-regular)",
              color: on ? "var(--text-heading)" : "var(--text-body)",
              background: on ? "var(--surface-marked)" : "transparent",
              border: `var(--border-1) solid ${on ? "var(--stroke-ink)" : "transparent"}`,
              borderRadius: "var(--radius-b)",
            }}>
            {it.icon && <Icon name={it.icon} size={17} />}
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.count !== undefined && <span style={{ font: "var(--type-data)", color: "var(--text-muted)" }}>{it.count}</span>}
          </button>
        );
      })}
      {footer && <div style={{ marginTop: "auto", paddingTop: "var(--space-5)" }}>{footer}</div>}
    </nav>
  );
}
