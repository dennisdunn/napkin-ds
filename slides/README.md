# Slide template — napkin review deck

Six slide layouts for the meeting where you show the mock. Each slide is a 1280×720
`NapkinSheet`-style sheet, stamped "Not final", with the logo and a page number on the
bottom rule.

| File | Layout | Use it for |
| --- | --- | --- |
| `TitleSlide.jsx` | Oversized Caveat title, rule, premise | Opening the review |
| `AgendaSlide.jsx` | Numbered drawn boxes, sub-line each | Setting expectations for the hour |
| `ComparisonSlide.jsx` | Two cards side by side, traffic-light verdicts | Asking for a decision between options |
| `BigQuoteSlide.jsx` | Full-bleed pull quote | Research findings, customer voice |
| `WalkthroughSlide.jsx` | Screen placeholder + numbered red-pen callouts | Explaining one screen in detail |
| `StatusSlide.jsx` | Red/amber/green health table | "Where each piece stands" |

Every layout takes props, so the copy is yours: `<TitleSlide title="Meridian" subtitle="…" />`.

**Deck rules.** One idea per slide. Callout numbers are red pen, in Caveat — they are notes
*about* the design, so they use the reviewer's hand, not the interface's. Keep the "Not
final" stamp on every slide; the deck usually outlives the meeting and gets forwarded.
