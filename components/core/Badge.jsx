import React from "react";

const TONES = {
  neutral: { bg: "var(--surface-fill)", fg: "var(--ink-2)", bd: "var(--stroke-soft)" },
  note: { bg: "var(--surface-marked)", fg: "var(--ink-1)", bd: "var(--ink-3)" },
  info: { bg: "var(--napkin-2)", fg: "var(--ink-2)", bd: "var(--ink-3)" },
  /* traffic lights */
  stop: { bg: "var(--status-stop-wash)", fg: "var(--status-stop)", bd: "var(--status-stop)" },
  caution: { bg: "var(--status-caution-wash)", fg: "#8a6208", bd: "var(--status-caution)" },
  go: { bg: "var(--status-go-wash)", fg: "var(--status-go)", bd: "var(--status-go)" },
  /* aliases kept so existing mocks don't break */
  todo: { bg: "var(--status-stop-wash)", fg: "var(--status-stop)", bd: "var(--status-stop)" },
  done: { bg: "var(--status-go-wash)", fg: "var(--status-go)", bd: "var(--status-go)" },
};

export function Badge({ tone = "neutral", children, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "2px 10px 3px",
        background: t.bg, color: t.fg,
        border: `var(--border-hair) solid ${t.bd}`,
        borderRadius: "var(--radius-b)",
        font: "var(--type-caption)", fontWeight: "var(--weight-bold)",
        letterSpacing: "var(--tracking-loose)", whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
