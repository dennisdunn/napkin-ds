import React from "react";

export function Tooltip({ content, placement = "top", children, style, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === "bottom"
    ? { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }
    : { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" };
  return (
    <span
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      style={{ position: "relative", display: "inline-flex", ...style }} {...rest}
    >
      {children}
      {open && (
        <span style={{
          position: "absolute", ...pos, zIndex: 40, whiteSpace: "nowrap",
          padding: "4px 10px 5px",
          background: "var(--surface-inverse)", color: "var(--text-inverse)",
          font: "var(--type-caption)", borderRadius: "var(--radius-b)",
          boxShadow: "var(--shadow-sketch-sm)",
        }}>{content}</span>
      )}
    </span>
  );
}
