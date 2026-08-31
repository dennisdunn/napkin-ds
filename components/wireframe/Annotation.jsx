import React from "react";

/** A red-pen margin note. Speaks to the reviewer, never to the end user. */
export function Annotation({ children, arrow = "left", tone = "red", tilt = -1.2, style, ...rest }) {
  const color = tone === "ink" ? "var(--ink-2)" : "var(--pen-red)";
  const arrows = { left: "\u2190", right: "\u2192", up: "\u2191", down: "\u2193", none: "" };
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
        font: "var(--weight-bold) var(--text-md)/1.2 var(--font-display)",
        color, transform: `rotate(${tilt}deg)`, whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {arrow === "left" && <span aria-hidden="true">{arrows.left}</span>}
      <span>{children}</span>
      {arrow !== "left" && arrow !== "none" && <span aria-hidden="true">{arrows[arrow]}</span>}
    </span>
  );
}
