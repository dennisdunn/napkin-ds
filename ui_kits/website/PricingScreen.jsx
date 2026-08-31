import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Card } from "../../components/core/Card.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Badge } from "../../components/core/Badge.jsx";
import { Icon } from "../../components/core/Icon.jsx";
import { Switch } from "../../components/forms/Switch.jsx";
import { Annotation } from "../../components/wireframe/Annotation.jsx";

const PLANS = [
  { name: "Solo", price: "$18", note: "one seat", feats: ["Unlimited jobs", "Client comments", "Email support"] },
  { name: "Team", price: "$54", note: "five seats", feats: ["Everything in Solo", "Shared inbox", "Invoicing", "Priority support"], featured: true },
  { name: "Studio", price: "Talk to us", note: "unlimited seats", feats: ["Everything in Team", "SSO", "Custom fields"] },
];

export function PricingScreen() {
  return (
    <section style={{ padding: "var(--space-8) var(--space-7)" }}>
      <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
        <Heading level={1}>Pricing</Heading>
        <p style={{ font: "var(--type-body)", color: "var(--text-body)" }}>Per month, billed however suits you. Numbers below are illustrative.</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-4)", marginTop: "var(--space-4)" }}>
          <span style={{ font: "var(--type-body)" }}>Monthly</span>
          <Switch />
          <span style={{ font: "var(--type-body)" }}>Yearly</span>
          <Badge tone="note">2 months free</Badge>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-5)", marginTop: "var(--space-7)", alignItems: "start" }}>
        {PLANS.map((p, i) => (
          <Card key={p.name} radius={i === 1 ? "b" : "a"} tilt={i === 1 ? -0.8 : 0} padding="var(--space-6)"
            style={i === 1 ? { borderWidth: "var(--border-2)", boxShadow: "var(--shadow-lifted)" } : undefined}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ font: "var(--type-card-title)", color: "var(--text-heading)", margin: 0 }}>{p.name}</h3>
              {p.featured && <Badge tone="note">Most picked</Badge>}
            </div>
            <div style={{ font: "var(--weight-bold) var(--text-3xl)/1.1 var(--font-display)", color: "var(--text-heading)", marginTop: "var(--space-3)" }}>{p.price}</div>
            <div style={{ font: "var(--type-caption)", color: "var(--text-muted)" }}>{p.note}</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "var(--space-5) 0", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {p.feats.map((ft) => (
                <li key={ft} style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", font: "var(--type-body)" }}>
                  <Icon name="check" size={16} strokeColor="var(--ink-2)" />{ft}
                </li>
              ))}
            </ul>
            <Button variant={p.featured ? "primary" : "secondary"} fullWidth radius={i % 2 ? "b" : "a"}>Choose {p.name}</Button>
          </Card>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "var(--space-6)" }}>
        <Annotation arrow="up">do we show VAT here?</Annotation>
      </div>
    </section>
  );
}
