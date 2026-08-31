import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Card } from "../../components/core/Card.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Badge } from "../../components/core/Badge.jsx";
import { Field } from "../../components/forms/Field.jsx";
import { Textarea } from "../../components/forms/Textarea.jsx";
import { Placeholder } from "../../components/wireframe/Placeholder.jsx";
import { TextLines } from "../../components/wireframe/TextLines.jsx";
import { Annotation } from "../../components/wireframe/Annotation.jsx";
import { Divider } from "../../components/core/Divider.jsx";

export function JobDetailScreen({ onDelete, onSave }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: "var(--space-6)", maxWidth: 1040, alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          <Heading level={1}>Meridian rebrand</Heading>
          <Badge tone="todo">Overdue</Badge>
        </div>
        <Placeholder label="Proof preview" height={220} />
        <Card title="Brief" radius="b">
          <TextLines lines={4} lastWidth="48%" />
        </Card>
        <Card title="Add a note" radius="a">
          <Field label="Note"><Textarea rows={3} placeholder="Client asked for a warmer mark" /></Field>
          <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
            <Button variant="primary" size="sm" onClick={onSave}>Post note</Button>
            <Button variant="ghost" size="sm">Attach file</Button>
          </div>
        </Card>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
        <Card title="Details" radius="c" padding="var(--space-5)">
          {[["Client", "Meridian Co."], ["Owner", "Dana Kerr"], ["Due", "Aug 24"], ["Budget", "$6,200"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", font: "var(--type-body)" }}>
              <span style={{ color: "var(--text-muted)" }}>{k}</span>
              <span style={{ color: "var(--text-heading)", fontWeight: "var(--weight-bold)" }}>{v}</span>
            </div>
          ))}
          <Divider />
          <Annotation arrow="left">who can edit this?</Annotation>
        </Card>
        <Card title="Files" radius="b" padding="var(--space-5)">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
            <Placeholder label="v3.pdf" height={70} />
            <Placeholder label="v2.pdf" height={70} />
          </div>
        </Card>
        <Button variant="danger" fullWidth onClick={onDelete}>Delete job</Button>
      </div>
    </div>
  );
}
