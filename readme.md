# Napkin Design System

A design system that looks like a product sketched in ballpoint pen on a paper napkin.

Its job is social, not decorative: when a client sees a screen drawn this way, nobody asks
whether the blue is the final blue. Every design shown in it reads as *a proposal about
structure* — which is exactly what an early review should be about. The moment a mock
looks finished, feedback shifts from "should this step exist?" to "can we try a lighter
grey?", and the iteration you needed never happens.

## What it is (and isn't)

- **Is:** a complete interface kit — buttons, forms, tables, dialogs, navigation, charts,
  placeholders and margin notes — all rendered as ballpoint strokes on quilted napkin
  paper.
- **Isn't:** a theme for shipping software. Nothing here should reach production. It is a
  deliberate dead end, and that is the feature.

## Sources

The whole system was imported from its GitHub repository:

- **https://github.com/dennisdunn/napkin-ds** (branch `main`) — tokens, components,
  guidelines, UI kits, slides and logos all come from there verbatim. Explore that repo
  directly for the fullest picture; `github.md` at this project's root records the sync
  point and a screen map so the import can be refreshed.

Upstream, no brand, codebase, Figma file or screenshots were supplied — the system was
authored from a written brief ("wireframe mockup, sketchy icons, hand-drawn letter fonts,
drawn borders, ballpoint pen on a napkin"). Everything is therefore invented to the brief
rather than recovered from a client source, with two external dependencies, both flagged
under **Caveats**:

- **Type:** Caveat, Kalam and Cutive Mono, self-hosted from `assets/fonts/` — the `.woff2`
  binaries are present, so type needs no network.
- **Icons:** Lucide, served from `unpkg.com/lucide-static`, roughened at runtime by an SVG
  turbulence filter.

The sample product shown in the UI kits — "Northpoint", a studio job tracker — is invented
scaffolding for demonstrating the system, not a real client.

---

## CONTENT FUNDAMENTALS

Copy in a napkin mock has two voices, and mixing them destroys the effect.

**1. Interface voice — the copy inside the design.** Written as if the product were real,
because in review people need to read it as product copy. Sentence case, plain, short.
Labels are one or two words (Name, Owner, Due). Placeholders are examples ("Q3 rollout"),
never instructions ("Enter a name"). Buttons are verbs or noun phrases — "New job",
"Post note", "Approve proof" — never "Learn more" or "Get started". Numbers are round and
obviously illustrative ($8,400 · 12 open jobs), and anything a client might mistake for
research gets a caption saying otherwise ("shape only", "Quote to be sourced").

**2. Reviewer voice — the copy *about* the design.** Red pen, first person plural or none
at all, written in the display hand so it can never be confused with interface text. It
asks questions rather than making claims: *"copy still TBD"*, *"do we need this step?"*,
*"who can edit this?"*, *"sort order still open"*. Two or three per screen at most — a
sheet covered in notes reads as chaos, not rigour.

**Rules of thumb**

- **No emoji.** Ever. A hand-drawn system that reaches for emoji stops looking hand-drawn.
- **No lorem ipsum in visible product copy.** Either write the real sentence or use
  `TextLines` squiggles, which honestly admit the copy doesn't exist yet. Fake Latin
  pretends.
- Every screen carries a `Stamp` — "Not final", "Concept v0.3" — top-right of the sheet.
- Unicode arrows do navigation work (&rarr;, &larr;); annotation arrows point at the thing
  they mean.
- The vibe: a confident designer talking through a sketch at a table, mid-conversation.
  Specific, a little unfinished, never precious and never markety.

---

## VISUAL FOUNDATIONS

**Foundation.** One blue ballpoint, one paper napkin, and a red pen for notes. Everything
below follows from that constraint — if a treatment couldn't be made with those three
things, it doesn't belong.

**Colour.** Structure is drawn entirely in ballpoint blue at five pressures: `#1b2a6b`
(pressed hard — borders, headings), `#2c3e85` (normal — body), `#737fae` (light — muted),
`#a9b1cd` and `#d9dce8` (faded — hairlines, quilting). Fills are ink *washes*
(`rgba(44,62,133,.12/.22)`), the look of a stroke gone over twice — never a flat tint of a
new hue. Paper is five warm whites, `#fefdfa` to `#d8d2c3`. There is no brand colour and no accent palette — a napkin has no brand.

**The traffic lights.** Exactly three hues carry meaning, and they mean what they mean
everywhere else in the world: **red `#c0392b` = stop** (blocked, overdue, failing,
destructive), **amber `#d9a021` = caution** (at risk, pending, needs a decision),
**green `#2f6b4f` = go** (approved, on track, done). Each has a matching wash for fills.
They appear as `Badge` tones (`stop` / `caution` / `go`), `Toast` tones
(`error` / `warn` / `ok`) and the `StatusDot` component. Two rules keep them working: a
light is **always paired with a word** (colour alone excludes colour-blind reviewers), and
these hues are **never used decoratively** — the moment red is a styling choice, it stops
meaning stop. Red doubles as the annotation pen, which is consistent: a margin note is a
"stop and look at this".

**Type.** Three hands, and the shift between them *is* the hierarchy. **Caveat** (display)
for page and section titles and every margin note — fast, cursive, unmistakably a person.
**Kalam** (interface) for everything a user would read: card titles, body, labels, hints —
thin ballpoint strokes, legible at 13px. **Cutive Mono** for counts, codes and timestamps,
used sparingly because mono reads as "real data". Scale runs 11 → 62px in nine coarse
steps; body is 15/1.6, because handwriting needs more leading than a UI face.

**Backgrounds & imagery.** The napkin surface: warm white with a 13px quilted emboss
(`.sk-napkin`), and for the sheet itself a dashed inner border band and a scalloped bottom
edge (`.sk-napkin-sheet`). **No photography, ever.** Imagery is `Placeholder` — a filled
box with drawn diagonals and a label saying what belongs there. Charts are
`ChartPlaceholder`: unlabelled, axis-free shapes, so nobody reads a number off a mock. No
gradients anywhere.

**Cards & borders.** One container: a 2px ballpoint rectangle with an asymmetric radius
(`255px 15px 225px 15px / 15px 225px 15px 255px` and its siblings), so no two corners
match and nothing looks snapped to a grid. Neighbouring cards alternate radius `a`/`b`.
Hairlines are 1px `--ink-4`; dashed borders mean "region to be defined".

**Shadows.** Hard offsets only — `2–5px` with zero blur in `--ink-4`, which is a second pen
pass, not light. The single soft shadow in the system is the napkin lying on the table
(`--shadow-napkin`). No inner shadows, no glows.

**Radii.** Four asymmetric wobble sets (`a`, `b`, `c`, `blob`), a 2px flat for stamps, and
`999px` used exactly once, on `Switch`. Radio buttons use a lopsided blob rather than a
circle — a perfect circle is the one shape a hand can't draw.

**Motion.** 140ms, `cubic-bezier(.2,.8,.3,1)`, and almost nothing moves. No entrance
animation, no parallax, no scroll effects: a sketch that animates looks built.

**Hover & press.** Hover lifts the element 1px toward the top-left and deepens the offset
shadow (as if the paper curled); press pushes it 2px down-right and removes the shadow
entirely — flat against the table. Ghost controls fill with `--ink-wash` on hover. Links
underline wavy on hover.

**Focus.** The outline goes `--ink-1` and gains a 2px hard offset shadow in the same ink —
pressed harder, not glowing.

**Transparency & blur.** No blur anywhere. Transparency appears only as ink washes and the
28% ink scrim behind dialogs.

**Layout.** Sheets max out at 1040–1240px, sidebar 232px, top bar 60px, 24px gutters, 4px
spacing base (2 → 96). Prose measures ~62ch. Nothing is sticky or fixed except a toast.
Sheets may be rotated ±1° — more than that reads as decoration, and a *grid* of tilted
cards reads as a mess.

**The wobble filter.** `SketchFilter` mounts two SVG turbulence filters; `.sk-rough` and
`.sk-rough-strong` displace strokes by 2.2/4px so edges and icons ripple like real pen. It
is opt-in, because applied to everything it costs paint performance and starts to look like
a filter rather than a drawing.

---

## ICONOGRAPHY

- **Lucide** is the icon set, **self-hosted in `assets/icons/`** (45 glyphs, ISC licence —
  `assets/icons/LICENSE`). Each is pulled per-glyph as an SVG mask so it takes
  `currentColor`, then pushed through `#sk-rough` so the strokes wobble. Nothing is fetched
  from a CDN. `Icon.jsx` finds the folder by looking at whichever of `_ds_bundle.js` or
  `styles.css` the page loaded, so it resolves at any nesting depth.
  This is a **flagged substitution**: no hand-drawn open icon set exists at Lucide's
  coverage, and drawing 200 icons by hand would have produced a worse, inconsistent set.
  Send me a sketchy icon font and I'll swap it in — only `Icon.jsx` changes.
- **Need a glyph that isn't there?** Drop the Lucide SVG into `assets/icons/` under its
  Lucide name and `<Icon name="…" />` picks it up. The 45 shipped cover the kits and slides.
- Always via `<Icon name="…" />`. Never inline an SVG icon in a screen: the filter and
  sizing rules live in the component.
- Sizes: 16 inline, 20 default, 24 navigation, 26–32 feature/empty states. Icons are
  decorative — every icon in the kits sits beside a text label.
- **No emoji as iconography.** Unicode is typography only: arrows in annotations, `&rsaquo;`
  in breadcrumbs, `&hellip;`.
- **The system's own logo** lives in `assets/`: a drawn napkin with three pen strokes on it.
  `logo.svg` (mark, full colour), `logo-wordmark.svg` (mark + "Napkin" set in live Caveat,
  with a "design system" sub-line), `logo-wordmark-paths.svg` (same lockup with the
  letterforms drawn as stroke paths — no font dependency, use this anywhere the webfont
  might not load: email, exports, other people's decks), and `logo-mono.svg` /
  `logo-wordmark-paths-mono.svg` in `currentColor` for dark surfaces and favicons.
  Minimum size 24px; keep half the mark's width as clear space; never recolour it into the
  traffic-light hues.
- **Client logos are a different matter.** No client mark was supplied and none was drawn.
  Inside a mock, render the product name in Caveat beside a drawn initial box, as the UI
  kits do — a real logo on a napkin sketch is the single detail most likely to make someone
  think the design is finished.

---

## Index

| Path | What it is |
| --- | --- |
| `styles.css` | Global entry point — `@import`s only. Consumers link this one file. |
| `tokens/colors.css` | Napkin paper, ballpoint pressures, ink washes, other pens, semantic aliases. |
| `tokens/typography.css` | Self-hosted font import, three hands, size scale, semantic type shorthands. |
| `tokens/spacing.css` | Spacing steps, control heights, layout metrics. |
| `tokens/elevation.css` | Border widths, wobble radii, offset shadows, motion, tilts. |
| `tokens/sketch.css` | The look itself: `.sk-napkin`, `.sk-napkin-sheet`, `.sk-box`, `.sk-rough`, `.sk-marker`, `.sk-graph`. |
| `guidelines/*.html` | 17 foundation specimen cards (Colors, Type, Spacing, Brand). |
| `components/core/` | Button, IconButton, Badge, Card, Divider, Heading, Icon, SketchFilter |
| `components/forms/` | Field, Input, Textarea, Select, Checkbox, Radio, Switch |
| `components/feedback/` | Dialog, Toast, Tooltip, StatusDot |
| `components/navigation/` | Tabs, Breadcrumb, SideNav |
| `components/wireframe/` | NapkinSheet, Placeholder, TextLines, Annotation, Stamp, ChartPlaceholder |
| `ui_kits/app/` | Click-through app mock: overview, jobs, job detail, settings. |
| `ui_kits/website/` | Marketing site, pricing, and three phone screens. |
| `slides/` | Six review-deck layouts at 1280×720 (see `slides/README.md`). |
| `templates/review-sheet/` | Template: a stamped review sheet with cards, a form and margin notes. |
| `templates/app-mock/` | Template: the click-through app mock (overview, jobs, job detail, settings). |
| `templates/site-mock/` | Template: the click-through marketing site (landing, pricing, phone screens). |
| `thumbnail.html` | The system's homepage tile. |
| `github.md` | Source repo, last sync, screen map. |
| `assets/` | Logos, `fonts/` (five self-hosted `.woff2`), `icons/` (45 Lucide SVGs). |
| `package.json`, `LICENSE`, `.gitignore`, `CONTRIBUTING.md` | GitHub distribution (MIT). |
| `SKILL.md` | Agent-skill entry point. |

Each component directory holds `<Name>.jsx`, `<Name>.d.ts` (props contract) and
`<Name>.prompt.md` (what & when, usage, variants), plus one specimen card.

### Intentional additions

Nothing here was recovered from a source, so the inventory is the standard set sized to the
brief. Five components exist only because this system is a *mockup* system, and they are
what makes it one:

- **NapkinSheet** — the paper. Without it the components float on a web page.
- **Stamp** — the "Not final" disclaimer, as a rubber stamp.
- **Annotation** — red-pen margin notes; the mechanism for asking the client a question
  inside the design.
- **Placeholder / TextLines / ChartPlaceholder** — honest gaps for imagery, copy and data.
- **StatusDot** — the traffic light, drawn as a lopsided blob.
- **SketchFilter / Icon** — the two pieces that make third-party icons look hand-drawn.

## Distributing it

The repository is the package: it has no build step, so consumers can link it straight from
a checkout or a CDN.

```bash
git clone https://github.com/USER/napkin-design-system.git
```

```html
<link rel="stylesheet" href="napkin-design-system/styles.css">
```

`styles.css` is the only entry point — it `@import`s every token file and the sketch
utilities, and pulls the three webfonts. React components are plain `.jsx` with a single
named export each and no dependencies beyond React; import them directly or run them through
whatever bundler the consuming project already has. `package.json` declares
`react >=17` as a peer dependency and MIT as the licence; `CONTRIBUTING.md` carries the
house rules for additions. Generated files (`_ds_bundle.js` and friends) are gitignored —
they are build output, not source.

As an agent skill, the folder works as-is: `SKILL.md` at the root, `readme.md` as the guide.
Drop the whole directory into `.claude/skills/napkin-design/`.

## How to use it well

1. Wrap the screen in `NapkinSheet`; put `.sk-napkin` on the page behind it.
2. Build the real structure with the real components. Don't simplify the layout because
   it's "just a mock" — structure is the thing under review.
3. Write real interface copy. Squiggle only what genuinely isn't written.
4. Add two or three `Annotation`s asking the questions you actually want answered.
5. Stamp it.

## CAVEATS

- **Fonts are chosen substitutions.** Caveat / Kalam / Cutive Mono are matches for
  "ballpoint handwriting", not files anyone supplied. The five `.woff2` binaries are now
  committed in `assets/fonts/` (all OFL 1.1) and the CDN import has been removed, so the
  system is fully offline — but if you have a real hand, swapping the three `src` values in
  `assets/fonts/fonts.css` is the whole job.
- **Icons are Lucide, roughened at runtime**, loaded from unpkg per glyph. Also a CDN
  dependency, and also swappable.
- **The logo is the system's own** (a drawn napkin), not a client mark. No client imagery or
  photography exists here and none was invented.
- **The slide template is invented to the brief**, not derived from a deck you supplied —
  six layouts that suit a design review. Send me a real deck and I'll match its structure.
- **Two wordmarks ship on purpose.** `logo-wordmark.svg` sets "Napkin" as live Caveat text
  (editable, needs the webfont); `logo-wordmark-paths.svg` draws the same letters as stroke
  paths and renders identically everywhere. The outlined one has no "design system"
  sub-line — say the word if you want that drawn too.
- The UI kits recreate an **invented** sample product; there was no real product to
  replicate.
- The wobble filter is CSS `filter` on live DOM — heavy if applied to a whole screen. It is
  opt-in for that reason.
