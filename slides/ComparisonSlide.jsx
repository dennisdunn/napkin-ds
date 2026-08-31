import React from "react";
import { Slide } from "./Slide.jsx";
import { Heading } from "../components/core/Heading.jsx";
import { Card } from "../components/core/Card.jsx";
import { Placeholder } from "../components/wireframe/Placeholder.jsx";
import { Badge } from "../components/core/Badge.jsx";
import { Annotation } from "../components/wireframe/Annotation.jsx";

export function ComparisonSlide({ title = "Two ways into a job" }) {
  const cols = [
    { label: "A &mdash; list first", tone: "caution", body: "Everything in one table. Fast to scan, slow to decide.", verdict: "Needs a filter to be usable at 200 jobs" },
    { label: "B &mdash; decisions first", tone: "go", body: "Only what's waiting on you, with the list one tap away.", verdict: "Fewer clicks for the daily case" },
  ];
  return (
    <Slide number="03">
      <Heading level={1}>{title}</Heading>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 42, marginTop: 34 }}>
        {cols.map((c, i) => (
          <Card key={c.label} radius={i ? "b" : "a"} padding="26px" tilt={i ? 0.5 : -0.5}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ font: "var(--weight-bold) 28px/1.1 var(--font-display)", color: "var(--text-heading)" }}
                dangerouslySetInnerHTML={{ __html: c.label }} />
              <Badge tone={c.tone}>{c.tone === "go" ? "Recommended" : "Trade-off"}</Badge>
            </div>
            <div style={{ margin: "18px 0" }}><Placeholder label="Screen sketch" height={230} /></div>
            <p style={{ font: "var(--type-body)", fontSize: "var(--text-md)", color: "var(--text-body)", margin: 0 }}>{c.body}</p>
            <p style={{ font: "var(--type-caption)", color: "var(--text-muted)", marginTop: 10 }}>{c.verdict}</p>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 22 }}><Annotation arrow="up">which one do we build?</Annotation></div>
    </Slide>
  );
}
