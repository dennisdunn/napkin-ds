import React from "react";

export function Card({
  title, subtitle, actions, footer, radius = "a", tilt = 0,
  padding = "var(--space-6)", hoverable = false, children, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const lift = hoverable && hover;
  return (
    <section
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--surface-card)",
        border: "var(--border-1) solid var(--stroke-ink)",
        borderRadius: radius === "b" ? "var(--radius-b)" : radius === "c" ? "var(--radius-c)" : "var(--radius-a)",
        boxShadow: lift ? "var(--shadow-lifted)" : "var(--shadow-sketch)",
        transform: `rotate(${tilt}deg) translate(${lift ? -2 : 0}px, ${lift ? -2 : 0}px)`,
        transition: "transform var(--dur) var(--ease-sketch), box-shadow var(--dur) var(--ease-sketch)",
        padding,
        ...style,
      }}
      {...rest}
    >
      {(title || actions) && (
        <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--space-4)", marginBottom: children ? "var(--space-4)" : 0 }}>
          <div>
            {title && <h3 style={{ margin: 0, font: "var(--type-card-title)", color: "var(--text-heading)" }}>{title}</h3>}
            {subtitle && <p style={{ margin: "2px 0 0", font: "var(--type-caption)", color: "var(--text-muted)" }}>{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
      {footer && (
        <footer style={{ marginTop: "var(--space-5)", paddingTop: "var(--space-4)", borderTop: "var(--border-hair) solid var(--stroke-soft)", font: "var(--type-caption)", color: "var(--text-muted)" }}>
          {footer}
        </footer>
      )}
    </section>
  );
}
