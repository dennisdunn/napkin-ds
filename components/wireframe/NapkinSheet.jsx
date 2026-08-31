import React from "react";
import { SketchFilter } from "../core/SketchFilter.jsx";

/** The paper the mock is drawn on: quilted napkin white, soft table shadow,
 *  scalloped bottom edge. Wrap whole screens in one. */
export function NapkinSheet({ tilt = 0, padding = "var(--space-7)", scalloped = true, children, style, ...rest }) {
  return (
    <div
      className="sk-napkin-sheet"
      style={{
        position: "relative",
        padding,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        borderRadius: "3px",
        ...style,
      }}
      {...rest}
    >
      <SketchFilter />
      {children}
      {scalloped && (
        <span aria-hidden="true" style={{
          position: "absolute", left: 0, right: 0, bottom: -9, height: 10,
          backgroundImage: "radial-gradient(circle at 5px 0, var(--napkin-0) 5px, transparent 5.5px)",
          backgroundSize: "10px 10px", backgroundRepeat: "repeat-x",
        }} />
      )}
    </div>
  );
}
