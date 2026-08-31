import React from "react";
import { Icon } from "../core/Icon.jsx";

const TONES = { info: "var(--ink-1)", ok: "var(--status-go)", warn: "var(--status-caution)", error: "var(--status-stop)" };

export function Toast({ tone = "info", title, action, onDismiss, children, style, ...rest }) {
  return (
    <div role="status" style={{
      display: "flex", alignItems: "flex-start", gap: "var(--space-4)",
      minWidth: 280, maxWidth: 420, padding: "var(--space-4) var(--space-5)",
      background: "var(--surface-card)",
      border: `var(--border-1) solid ${TONES[tone] || TONES.info}`,
      borderRadius: "var(--radius-b)", boxShadow: "var(--shadow-sketch)",
      ...style,
    }} {...rest}>
      <Icon name={tone === "ok" ? "check" : tone === "error" ? "octagon-x" : tone === "warn" ? "triangle-alert" : "info"} size={18} strokeColor={TONES[tone]} />
      <div style={{ flex: 1 }}>
        {title && <div style={{ font: "var(--type-card-title)", color: "var(--text-heading)" }}>{title}</div>}
        {children && <div style={{ font: "var(--type-caption)", color: "var(--text-muted)", marginTop: 2 }}>{children}</div>}
      </div>
      {action}
      {onDismiss && (
        <button onClick={onDismiss} aria-label="Dismiss" style={{ border: 0, background: "transparent", cursor: "pointer", color: "var(--ink-3)", padding: 0, display: "flex" }}>
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}
