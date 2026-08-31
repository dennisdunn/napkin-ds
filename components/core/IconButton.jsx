import React from "react";
import { Icon } from "./Icon.jsx";

export function IconButton({ icon = "more-horizontal", label, size = "md", bordered = true, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const box = size === "sm" ? 30 : size === "lg" ? 48 : 38;
  return (
    <button
      type="button" aria-label={label || icon} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: box, height: box, display: "inline-grid", placeItems: "center",
        background: hover ? "var(--state-hover-fill)" : "transparent",
        color: "var(--text-heading)",
        border: bordered ? "var(--border-1) solid var(--stroke-ink)" : "var(--border-1) solid transparent",
        borderRadius: "var(--radius-b)", cursor: "pointer",
        transition: "background var(--dur) var(--ease-sketch)",
        ...style,
      }}
      {...rest}
    >
      <Icon name={icon} size={size === "lg" ? 22 : 18} />
    </button>
  );
}
