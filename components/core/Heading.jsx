import React from "react";

const LEVELS = {
  1: { font: "var(--type-page-title)", tag: "h1" },
  2: { font: "var(--type-section-title)", tag: "h2" },
  3: { font: "var(--type-card-title)", tag: "h3" },
  4: { font: "var(--type-label)", tag: "h4" },
};

export function Heading({ level = 2, underline = false, marker = false, children, style, ...rest }) {
  const cfg = LEVELS[level] || LEVELS[2];
  const Tag = cfg.tag;
  return (
    <Tag
      style={{
        margin: 0, font: cfg.font, color: "var(--text-heading)",
        textWrap: "pretty",
        borderBottom: underline ? "var(--border-2) solid var(--stroke-ink)" : "none",
        display: underline || marker ? "inline-block" : "block",
        paddingBottom: underline ? 2 : 0,
        ...style,
      }}
      className={marker ? "sk-marker" : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
