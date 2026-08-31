import React from "react";
import { Button } from "../../components/core/Button.jsx";

export function SiteHeader({ page = "home", onNavigate }) {
  const links = [["home", "Home"], ["pricing", "Pricing"], ["mobile", "On your phone"], ["about", "About"]];
  return (
    <header style={{
      display: "flex", alignItems: "center", gap: "var(--space-6)",
      padding: "var(--space-5) var(--space-7)",
      borderBottom: "var(--border-1) solid var(--stroke-ink)",
    }}>
      <span style={{ font: "var(--weight-bold) var(--text-xl)/1 var(--font-display)", color: "var(--text-heading)" }}>Northpoint</span>
      <nav style={{ display: "flex", gap: "var(--space-5)", flex: 1 }}>
        {links.map(([k, l]) => (
          <button key={k} onClick={() => onNavigate && onNavigate(k)}
            style={{
              border: 0, background: "transparent", cursor: "pointer", padding: "2px 0",
              font: "var(--type-body)", fontWeight: page === k ? "var(--weight-bold)" : "var(--weight-regular)",
              color: page === k ? "var(--text-heading)" : "var(--text-body)",
              borderBottom: `var(--border-2) solid ${page === k ? "var(--stroke-ink)" : "transparent"}`,
            }}>{l}</button>
        ))}
      </nav>
      <Button variant="ghost" size="sm">Sign in</Button>
      <Button variant="primary" size="sm">Start a trial</Button>
    </header>
  );
}
