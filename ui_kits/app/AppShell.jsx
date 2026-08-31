import React from "react";
import { SideNav } from "../../components/navigation/SideNav.jsx";
import { Breadcrumb } from "../../components/navigation/Breadcrumb.jsx";
import { Input } from "../../components/forms/Input.jsx";
import { IconButton } from "../../components/core/IconButton.jsx";
import { Stamp } from "../../components/wireframe/Stamp.jsx";
import { SketchFilter } from "../../components/core/SketchFilter.jsx";

const NAV = [
  { value: "overview", label: "Overview", icon: "layout-dashboard" },
  { value: "jobs", label: "Jobs", icon: "list-checks", count: 12 },
  { value: "clients", label: "Clients", icon: "users" },
  { value: "invoices", label: "Invoices", icon: "receipt" },
  { value: "settings", label: "Settings", icon: "settings" },
];

/** The app frame every screen sits in: sidebar, top bar, napkin surface. */
export function AppShell({ view = "overview", onNavigate, crumbs = [], children }) {
  return (
    <div className="sk-napkin-sheet" style={{ display: "flex", height: "100%", minHeight: 720, position: "relative", overflow: "hidden" }}>
      <SketchFilter />
      <SideNav
        items={NAV} value={view} onChange={onNavigate}
        header={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              width: 28, height: 28, display: "grid", placeItems: "center",
              border: "var(--border-1) solid var(--stroke-ink)", borderRadius: "var(--radius-blob)",
              font: "var(--weight-bold) var(--text-sm)/1 var(--font-display)", color: "var(--text-heading)",
            }}>N</span>
            <span style={{ font: "var(--weight-bold) var(--text-lg)/1 var(--font-display)", color: "var(--text-heading)" }}>Northpoint</span>
          </div>
        }
        footer={<span style={{ font: "var(--type-caption)", color: "var(--text-muted)" }}>Sketch &middot; v0.3</span>}
      />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", background: "var(--surface-card)" }}>
        <header style={{
          height: "var(--topbar-h)", flex: "none", display: "flex", alignItems: "center", gap: "var(--space-4)",
          padding: "0 var(--space-6)", borderBottom: "var(--border-1) solid var(--stroke-ink)",
        }}>
          <Breadcrumb items={crumbs} style={{ flex: 1 }} />
          <Input icon="search" size="sm" placeholder="Jobs, clients" style={{ width: 220 }} />
          <IconButton icon="bell" label="Notifications" size="sm" />
          <span style={{
            width: 30, height: 30, display: "grid", placeItems: "center",
            border: "var(--border-1) solid var(--stroke-ink)", borderRadius: "50%",
            font: "var(--type-caption)", fontWeight: "var(--weight-bold)", color: "var(--text-heading)",
          }}>DK</span>
        </header>
        <div style={{ flex: 1, overflow: "auto", padding: "var(--space-6)", position: "relative" }}>
          <span style={{ position: "absolute", top: 14, right: 22, zIndex: 5 }}><Stamp>Not final</Stamp></span>
          {children}
        </div>
      </div>
    </div>
  );
}
