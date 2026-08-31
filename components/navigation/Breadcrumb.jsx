import React from "react";

export function Breadcrumb({ items = [], style, ...rest }) {
  return (
    <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", font: "var(--type-caption)", ...style }} {...rest}>
      {items.map((it, i) => {
        const label = it.label || it;
        const last = i === items.length - 1;
        return (
          <React.Fragment key={label}>
            <span style={{ color: last ? "var(--text-heading)" : "var(--text-muted)", fontWeight: last ? "var(--weight-bold)" : "var(--weight-regular)" }}>{label}</span>
            {!last && <span aria-hidden="true" style={{ color: "var(--stroke-soft)" }}>&rsaquo;</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
