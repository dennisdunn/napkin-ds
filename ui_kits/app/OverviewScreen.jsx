import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Card } from "../../components/core/Card.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Badge } from "../../components/core/Badge.jsx";
import { IconButton } from "../../components/core/IconButton.jsx";
import { ChartPlaceholder } from "../../components/wireframe/ChartPlaceholder.jsx";
import { TextLines } from "../../components/wireframe/TextLines.jsx";
import { Annotation } from "../../components/wireframe/Annotation.jsx";

const STATS = [
  { label: "Open jobs", value: "12", note: "3 due this week" },
  { label: "Unbilled", value: "$8,400", note: "across 5 clients" },
  { label: "Avg. turnaround", value: "4.2 d", note: "down from 5.1" },
];

export function OverviewScreen({ onOpenJob }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)", maxWidth: 1040 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "var(--space-5)" }}>
        <div>
          <Heading level={1}>Good morning, Dana</Heading>
          <p style={{ margin: "2px 0 0", font: "var(--type-body)", color: "var(--text-muted)" }}>Tuesday &middot; four jobs need a decision today.</p>
        </div>
        <Button variant="primary" icon="plus">New job</Button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-5)" }}>
        {STATS.map((s, i) => (
          <Card key={s.label} radius={i % 2 ? "b" : "a"} padding="var(--space-5)">
            <div style={{ font: "var(--type-label)", color: "var(--text-muted)" }}>{s.label}</div>
            <div style={{ font: "var(--weight-bold) var(--text-2xl)/1.1 var(--font-display)", color: "var(--text-heading)" }}>{s.value}</div>
            <div style={{ font: "var(--type-caption)", color: "var(--text-muted)" }}>{s.note}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "var(--space-5)", alignItems: "start" }}>
        <Card title="Jobs completed" subtitle="Last 8 weeks" actions={<IconButton icon="more-horizontal" label="More" bordered={false} size="sm" />}>
          <ChartPlaceholder kind="bars" height={170} label="shape only" />
        </Card>
        <Card title="Needs a decision" radius="b">
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {["Meridian rebrand", "Halloway fit-out", "Kestrel signage"].map((n, i) => (
              <li key={n} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                <button onClick={onOpenJob} style={{ flex: 1, textAlign: "left", border: 0, background: "transparent", cursor: "pointer", font: "var(--type-body)", color: "var(--text-body)" }}>{n}</button>
                <Badge tone={i === 0 ? "todo" : "neutral"}>{i === 0 ? "Overdue" : "Waiting"}</Badge>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "var(--space-5)" }}>
            <Annotation arrow="left">sort order still open</Annotation>
          </div>
        </Card>
      </div>

      <Card title="Activity" radius="c" padding="var(--space-5)">
        <TextLines lines={3} lastWidth="40%" />
      </Card>
    </div>
  );
}
