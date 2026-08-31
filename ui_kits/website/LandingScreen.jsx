import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Card } from "../../components/core/Card.jsx";
import { Icon } from "../../components/core/Icon.jsx";
import { Placeholder } from "../../components/wireframe/Placeholder.jsx";
import { TextLines } from "../../components/wireframe/TextLines.jsx";
import { Annotation } from "../../components/wireframe/Annotation.jsx";
import { Divider } from "../../components/core/Divider.jsx";

const FEATURES = [
  ["list-checks", "Every job on one page", "Status, owner and due date, without a spreadsheet."],
  ["message-square", "Client replies in context", "Comments sit on the proof they refer to."],
  ["receipt", "Invoice from the job", "Bill the hours already logged against it."],
];

export function LandingScreen({ onNavigate }) {
  return (
    <div>
      <section style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "var(--space-8)", alignItems: "center", padding: "var(--space-9) var(--space-7)" }}>
        <div>
          <Heading level={1} style={{ fontSize: "var(--text-4xl)" }}>Run the studio, not the spreadsheet.</Heading>
          <p style={{ font: "var(--type-body)", fontSize: "var(--text-md)", color: "var(--text-body)", maxWidth: "42ch", marginTop: "var(--space-4)" }}>
            Northpoint keeps jobs, proofs and invoices in one place, so nothing waits on someone remembering to chase it.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", marginTop: "var(--space-6)", alignItems: "center" }}>
            <Button variant="primary" size="lg" iconAfter="arrow-right">Start a trial</Button>
            <Button variant="ghost" size="lg" onClick={() => onNavigate && onNavigate("pricing")}>See pricing</Button>
          </div>
          <div style={{ marginTop: "var(--space-5)" }}>
            <Annotation arrow="left">headline copy is a placeholder</Annotation>
          </div>
        </div>
        <Placeholder label="Product screenshot" height={300} />
      </section>

      <Divider />

      <section style={{ padding: "var(--space-8) var(--space-7)" }}>
        <Heading level={2} marker>What it does</Heading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-5)", marginTop: "var(--space-6)" }}>
          {FEATURES.map(([icon, title, body], i) => (
            <Card key={title} radius={i === 1 ? "b" : "a"} hoverable>
              <Icon name={icon} size={26} strokeColor="var(--ink-2)" />
              <h3 style={{ font: "var(--type-card-title)", color: "var(--text-heading)", margin: "var(--space-4) 0 var(--space-2)" }}>{title}</h3>
              <p style={{ font: "var(--type-body)", color: "var(--text-body)", margin: 0 }}>{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 var(--space-7) var(--space-9)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)", alignItems: "center" }}>
        <Card radius="c" padding="var(--space-6)" tilt={-0.6}>
          <p style={{ font: "var(--weight-bold) var(--text-lg)/1.4 var(--font-display)", color: "var(--text-heading)", margin: 0 }}>
            &ldquo;We stopped losing an afternoon a week to status questions.&rdquo;
          </p>
          <p style={{ font: "var(--type-caption)", color: "var(--text-muted)", marginTop: "var(--space-4)" }}>Quote to be sourced from a real customer</p>
        </Card>
        <div>
          <Heading level={2}>Built for five-person studios</Heading>
          <div style={{ marginTop: "var(--space-5)" }}><TextLines lines={4} lastWidth="46%" /></div>
        </div>
      </section>
    </div>
  );
}
