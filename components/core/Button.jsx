import React from "react";
import { Icon } from "./Icon.jsx";

const SIZES = {
  sm: { height: "var(--control-h-sm)", padding: "0 12px", font: "var(--weight-bold) var(--text-xs)/1 var(--font-ui)", icon: 14 },
  md: { height: "var(--control-h-md)", padding: "0 var(--control-pad-x)", font: "var(--weight-bold) var(--text-sm)/1 var(--font-ui)", icon: 17 },
  lg: { height: "var(--control-h-lg)", padding: "0 var(--space-6)", font: "var(--weight-bold) var(--text-md)/1 var(--font-ui)", icon: 20 },
};

const VARIANTS = {
  primary: { background: "var(--ink-1)", color: "var(--text-inverse)", borderColor: "var(--ink-1)", shadow: "var(--shadow-sketch)" },
  secondary: { background: "var(--surface-card)", color: "var(--text-heading)", borderColor: "var(--stroke-ink)", shadow: "var(--shadow-sketch-sm)" },
  ghost: { background: "transparent", color: "var(--text-body)", borderColor: "transparent", shadow: "none" },
  danger: { background: "var(--surface-card)", color: "var(--pen-red)", borderColor: "var(--pen-red)", shadow: "var(--shadow-sketch-sm)" },
};

export function Button({
  variant = "secondary", size = "md", icon, iconAfter, disabled = false,
  fullWidth = false, radius = "a", onClick, children, style, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.secondary;
  const shift = disabled ? 0 : press ? 2 : hover ? -1 : 0;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "var(--space-3)",
        width: fullWidth ? "100%" : "auto",
        height: s.height, padding: s.padding, font: s.font,
        letterSpacing: "var(--tracking-loose)",
        background: hover && !disabled && variant === "ghost" ? "var(--state-hover-fill)" : v.background,
        color: v.color,
        border: `var(--border-1) solid ${v.borderColor}`,
        borderRadius: radius === "b" ? "var(--radius-b)" : radius === "pill" ? "var(--radius-pill)" : "var(--radius-a)",
        boxShadow: disabled || press ? "none" : hover ? "var(--shadow-lifted)" : v.shadow,
        transform: `translate(${shift}px, ${shift}px)`,
        transition: `transform var(--dur-fast) var(--ease-sketch), box-shadow var(--dur) var(--ease-sketch)`,
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        ...style,
      }}
      {...rest}
    >
      {icon ? <Icon name={icon} size={s.icon} /> : null}
      <span>{children}</span>
      {iconAfter ? <Icon name={iconAfter} size={s.icon} /> : null}
    </button>
  );
}
