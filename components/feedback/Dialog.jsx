import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Dialog({ open = true, title, subtitle, footer, width = 480, onClose, children, style, ...rest }) {
  if (!open) return null;
  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 60, display: "grid", placeItems: "center",
      background: "rgba(35,32,28,0.28)", padding: "var(--space-6)",
    }}>
      <div style={{
        width, maxWidth: "100%", background: "var(--surface-card)",
        border: "var(--border-2) solid var(--stroke-ink)", borderRadius: "var(--radius-a)",
        boxShadow: "var(--shadow-lifted)", padding: "var(--space-6)", ...style,
      }} {...rest}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
          <div>
            {title && <h2 style={{ margin: 0, font: "var(--type-section-title)", color: "var(--text-heading)" }}>{title}</h2>}
            {subtitle && <p style={{ margin: "2px 0 0", font: "var(--type-caption)", color: "var(--text-muted)" }}>{subtitle}</p>}
          </div>
          {onClose && (
            <button onClick={onClose} aria-label="Close" style={{ border: 0, background: "transparent", cursor: "pointer", color: "var(--ink-2)", padding: 0, display: "flex" }}>
              <Icon name="x" size={20} />
            </button>
          )}
        </header>
        {children}
        {footer && <footer style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>{footer}</footer>}
      </div>
    </div>
  );
}
