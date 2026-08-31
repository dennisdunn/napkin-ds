import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Badge } from "../../components/core/Badge.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Icon } from "../../components/core/Icon.jsx";
import { Placeholder } from "../../components/wireframe/Placeholder.jsx";
import { TextLines } from "../../components/wireframe/TextLines.jsx";
import { Annotation } from "../../components/wireframe/Annotation.jsx";

/** A hand-drawn phone outline — deliberately not a real device bezel. */
function Phone({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", alignItems: "center" }}>
      <div style={{
        width: 268, height: 540, padding: "var(--space-4)", boxSizing: "border-box",
        border: "var(--border-2) solid var(--stroke-ink)", borderRadius: "34px 30px 34px 30px / 30px 34px 30px 34px",
        background: "var(--surface-card)", boxShadow: "var(--shadow-sketch)",
        display: "flex", flexDirection: "column", gap: "var(--space-4)", overflow: "hidden",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", font: "var(--type-data)", color: "var(--text-muted)" }}>
          <span>9:41</span><span>&#9679;&#9679;&#9679;</span>
        </div>
        {children}
      </div>
      <span style={{ font: "var(--type-caption)", color: "var(--text-muted)" }}>{label}</span>
    </div>
  );
}

export function MobileScreens() {
  return (
    <section style={{ padding: "var(--space-8) var(--space-7)" }}>
      <Heading level={1}>On your phone</Heading>
      <p style={{ font: "var(--type-body)", color: "var(--text-body)", maxWidth: "48ch" }}>
        The same three screens, drawn at phone width. Layout only &mdash; interaction and copy come later.
      </p>
      <div style={{ display: "flex", gap: "var(--space-7)", marginTop: "var(--space-6)", flexWrap: "wrap" }}>
        <Phone label="Today">
          <Heading level={2}>Today</Heading>
          {["Meridian rebrand", "Halloway fit-out", "Kestrel signage"].map((j, i) => (
            <div key={j} style={{ border: "var(--border-1) solid var(--stroke-ink)", borderRadius: i % 2 ? "var(--radius-b)" : "var(--radius-a)", padding: "var(--space-4)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ font: "var(--type-card-title)", color: "var(--text-heading)" }}>{j}</span>
                <Badge tone={i === 0 ? "todo" : "neutral"}>{i === 0 ? "Late" : "Open"}</Badge>
              </div>
              <div style={{ marginTop: 8 }}><TextLines lines={1} lastWidth="70%" /></div>
            </div>
          ))}
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-around", borderTop: "var(--border-1) solid var(--stroke-ink)", paddingTop: "var(--space-3)" }}>
            {["home", "list-checks", "user"].map((n) => <Icon key={n} name={n} size={20} />)}
          </div>
        </Phone>

        <Phone label="Job detail">
          <Placeholder label="Proof" height={150} />
          <Heading level={3}>Meridian rebrand</Heading>
          <TextLines lines={3} lastWidth="40%" />
          <Button variant="primary" fullWidth size="sm">Approve proof</Button>
          <Button variant="ghost" fullWidth size="sm">Request changes</Button>
        </Phone>

        <Phone label="Capture">
          <Heading level={3}>New job</Heading>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {["Job name", "Client", "Due date"].map((l) => (
              <div key={l}>
                <div style={{ font: "var(--type-label)", color: "var(--text-heading)", marginBottom: 4 }}>{l}</div>
                <div style={{ height: 38, border: "var(--border-1) solid var(--stroke-ink)", borderRadius: "var(--radius-b)" }} />
              </div>
            ))}
          </div>
          <Annotation arrow="left">voice capture?</Annotation>
          <Button variant="primary" fullWidth style={{ marginTop: "auto" }}>Create job</Button>
        </Phone>
      </div>
    </section>
  );
}
