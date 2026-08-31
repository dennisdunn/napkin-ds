import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Badge } from "../../components/core/Badge.jsx";
import { Tabs } from "../../components/navigation/Tabs.jsx";
import { Select } from "../../components/forms/Select.jsx";
import { Checkbox } from "../../components/forms/Checkbox.jsx";
import { IconButton } from "../../components/core/IconButton.jsx";

const ROWS = [
  ["Meridian rebrand", "Meridian Co.", "Overdue", "todo", "Aug 24"],
  ["Halloway fit-out", "Halloway", "In review", "note", "Aug 29"],
  ["Kestrel signage", "Kestrel Ltd.", "In review", "note", "Sep 02"],
  ["Ardent packaging", "Ardent", "Approved", "done", "Sep 06"],
  ["Fenn brochure", "Fenn Bros.", "Draft", "neutral", "Sep 11"],
];

export function JobsScreen({ onOpenJob }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)", maxWidth: 1040 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <Heading level={1}>Jobs</Heading>
        <div style={{ display: "flex", gap: "var(--space-3)" }}>
          <Select options={["All owners", "Dana", "Ari"]} size="sm" style={{ width: 150 }} />
          <Button variant="primary" icon="plus" size="sm">New job</Button>
        </div>
      </div>

      <Tabs items={[{ value: "all", label: "All", count: 12 }, { value: "mine", label: "Mine", count: 4 }, { value: "done", label: "Archived" }]} />

      <div style={{ border: "var(--border-1) solid var(--stroke-ink)", borderRadius: "var(--radius-b)", overflow: "hidden", background: "var(--surface-card)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "36px 2fr 1.4fr 1fr 100px 44px", alignItems: "center", gap: "var(--space-4)", padding: "10px var(--space-5)", borderBottom: "var(--border-1) solid var(--stroke-ink)", background: "var(--surface-fill)", font: "var(--type-label)", color: "var(--text-muted)" }}>
          <span /><span>Job</span><span>Client</span><span>Status</span><span>Due</span><span />
        </div>
        {ROWS.map(([job, client, status, tone, due], i) => (
          <div key={job} onClick={onOpenJob}
            style={{ display: "grid", gridTemplateColumns: "36px 2fr 1.4fr 1fr 100px 44px", alignItems: "center", gap: "var(--space-4)", padding: "12px var(--space-5)", cursor: "pointer", borderBottom: i < ROWS.length - 1 ? "var(--border-hair) solid var(--stroke-hair)" : "none" }}>
            <Checkbox />
            <span style={{ font: "var(--type-body)", fontWeight: "var(--weight-bold)", color: "var(--text-heading)" }}>{job}</span>
            <span style={{ font: "var(--type-body)", color: "var(--text-body)" }}>{client}</span>
            <span><Badge tone={tone}>{status}</Badge></span>
            <span style={{ font: "var(--type-data)", color: "var(--text-muted)" }}>{due}</span>
            <IconButton icon="more-horizontal" label="More" bordered={false} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
