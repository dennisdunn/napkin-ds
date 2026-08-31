import React from "react";
import { Slide } from "./Slide.jsx";
import { Heading } from "../components/core/Heading.jsx";
import { StatusDot } from "../components/feedback/StatusDot.jsx";
import { Card } from "../components/core/Card.jsx";

const ROWS = [
  ["Job list & filters", "go", "Drawn, reviewed, signed off"],
  ["Job detail", "go", "Drawn — copy still open"],
  ["Mobile capture", "caution", "Sketched at phone width only"],
  ["Invoicing", "caution", "Waiting on the billing rules"],
  ["Client portal", "stop", "Blocked: no decision on who logs in"],
];

export function StatusSlide({ title = "Where each piece stands" }) {
  return (
    <Slide number="06">
      <Heading level={1} underline>{title}</Heading>
      <Card radius="a" padding="10px 26px 18px" style={{ marginTop: 34 }}>
        {ROWS.map(([name, status, note], i) => (
          <div key={name} style={{
            display: "grid", gridTemplateColumns: "1.1fr 190px 1.4fr", alignItems: "center", gap: 24,
            padding: "20px 0",
            borderBottom: i < ROWS.length - 1 ? "1px solid var(--stroke-hair)" : "none",
          }}>
            <span style={{ font: "var(--weight-bold) 28px/1.1 var(--font-display)", color: "var(--text-heading)" }}>{name}</span>
            <StatusDot status={status} size={18} showLabel />
            <span style={{ font: "var(--type-body)", fontSize: "var(--text-md)", color: "var(--text-muted)" }}>{note}</span>
          </div>
        ))}
      </Card>
      <p style={{ font: "var(--type-caption)", color: "var(--text-muted)", marginTop: 20 }}>
        Green go, amber caution, red stop &mdash; read them exactly as you would a traffic light.
      </p>
    </Slide>
  );
}
