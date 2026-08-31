import React from "react";
import { SketchFilter } from "./SketchFilter.jsx";

const CDN = "https://unpkg.com/lucide-static@0.474.0/icons/";

/** Lucide glyph, roughened by the sketch filter so it reads hand-drawn.
 *  See readme.md ICONOGRAPHY — this is a flagged substitution. */
export function Icon({ name = "square", size = 20, strokeColor, rough = true, title, style, ...rest }) {
  const url = CDN + name + ".svg";
  return (
    <span
      role="img"
      aria-label={title || name}
      title={title}
      style={{
        display: "inline-flex",
        width: size,
        height: size,
        color: strokeColor || "currentColor",
        filter: rough ? "url(#sk-rough)" : "none",
        flex: "none",
        ...style,
      }}
      {...rest}
    >
      <SketchFilter />
      <span
        aria-hidden="true"
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "currentColor",
          WebkitMaskImage: `url("${url}")`,
          maskImage: `url("${url}")`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    </span>
  );
}
