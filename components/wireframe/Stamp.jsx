import React from "react";

/** "NOT FINAL" — the disclaimer, drawn as a rubber stamp. */
export function Stamp({ children = "Not final", tone = "red", tilt = -8, size = "md", style, ...rest }) {
  const color = tone === "ink" ? "var(--ink-2)" : "var(--pen-red)";
  const pad = size === "sm" ? "3px 10px" : "6px 16px";
  const fs = size === "sm" ? "var(--text-xs)" : "var(--text-md)";
  return (
    <span
      style={{
        display: "inline-block", padding: pad,
        border: `var(--border-2) solid ${color}`, borderRadius: "var(--radius-flat)",
        color, opacity: 0.78,
        font: `var(--weight-bold) ${fs}/1 var(--font-ui)`,
        letterSpacing: "var(--tracking-stamp)", textTransform: "uppercase",
        transform: `rotate(${tilt}deg)`, whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
