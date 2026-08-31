# UI kit — Northpoint (app)

A click-through recreation of a small studio job-tracking app, drawn entirely in the
Napkin system. It exists to show what a *product mock* looks like in this style: real
structure, real interaction, obviously unfinished surface.

**Screens**

| File | Screen |
| --- | --- |
| `AppShell.jsx` | Sidebar + top bar + napkin sheet; wraps every screen |
| `OverviewScreen.jsx` | Stats row, drawn bar chart, "needs a decision" list |
| `JobsScreen.jsx` | Tabs, filter, drawn table with checkboxes and status badges |
| `JobDetailScreen.jsx` | Two-column detail, proof placeholder, note composer, delete |
| `SettingsScreen.jsx` | Form patterns: fields, selects, switches, radios |

**Interactions in `index.html`:** sidebar navigation, opening a job from either list,
delete → confirm dialog → toast, posting a note → toast.

Northpoint is an invented sample product, not a real client. Swap the copy; keep the
structure.
