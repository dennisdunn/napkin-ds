import React from "react";
import { Heading } from "../../components/core/Heading.jsx";
import { Card } from "../../components/core/Card.jsx";
import { Field } from "../../components/forms/Field.jsx";
import { Input } from "../../components/forms/Input.jsx";
import { Select } from "../../components/forms/Select.jsx";
import { Switch } from "../../components/forms/Switch.jsx";
import { Radio } from "../../components/forms/Radio.jsx";
import { Button } from "../../components/core/Button.jsx";
import { Divider } from "../../components/core/Divider.jsx";

export function SettingsScreen() {
  const [plan, setPlan] = React.useState("team");
  return (
    <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      <Heading level={1}>Settings</Heading>
      <Card title="Workspace" subtitle="Visible to everyone on the team">
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <Field label="Name" htmlFor="w"><Input id="w" defaultValue="Northpoint Studio" /></Field>
          <Field label="Time zone"><Select options={["Europe/London", "America/New_York", "Asia/Tokyo"]} /></Field>
        </div>
      </Card>
      <Card title="Notifications" radius="b">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <Switch label="Daily digest" defaultChecked />
          <Switch label="Job assigned to me" defaultChecked />
          <Switch label="Client comments" />
        </div>
      </Card>
      <Card title="Plan" radius="c">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {[["solo", "Solo &mdash; one seat"], ["team", "Team &mdash; five seats"], ["studio", "Studio &mdash; unlimited"]].map(([v, l]) => (
            <Radio key={v} name="plan" value={v} label={<span dangerouslySetInnerHTML={{ __html: l }} />} checked={plan === v} onChange={() => setPlan(v)} />
          ))}
        </div>
        <Divider />
        <div style={{ display: "flex", gap: "var(--space-3)" }}>
          <Button variant="primary">Save changes</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </Card>
    </div>
  );
}
