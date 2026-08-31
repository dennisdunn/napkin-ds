import React from "react";
import { SketchFilter } from "./SketchFilter.jsx";

/* Glyphs are self-hosted in assets/icons/ (Lucide, ISC). The folder sits next to
   styles.css / _ds_bundle.js, so find whichever of those the page loaded and hang
   the icon path off it — works at any nesting depth, and in consuming projects
   where the system lives under _ds/<folder>/. */
let ICON_BASE;
function iconBase() {
  if (ICON_BASE) return ICON_BASE;
  if (typeof document === "undefined") return "assets/icons/";
  const script = Array.from(document.querySelectorAll("script[src]")).find((s) => /_ds_bundle\.js(\?|$)/.test(s.src));
  if (script) return (ICON_BASE = script.src.replace(/_ds_bundle\.js.*$/, "") + "assets/icons/");
  const link = Array.from(document.querySelectorAll('link[rel~="stylesheet"]')).find((l) => /styles\.css(\?|$)/.test(l.href));
  if (link) return (ICON_BASE = link.href.replace(/styles\.css.*$/, "") + "assets/icons/");
  return "assets/icons/";
}

/** Lucide glyph, roughened by the sketch filter so it reads hand-drawn.
 *  See readme.md ICONOGRAPHY — this is a flagged substitution. */
export function Icon({ name = "square", size = 20, strokeColor, rough = true, title, style, ...rest }) {
  const url = iconBase() + name + ".svg";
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
