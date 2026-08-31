# assets

- `logo.svg` — the mark: a drawn napkin with three pen strokes.
- `logo-wordmark.svg` — mark + "Napkin" set in live Caveat, with a "design system" sub-line (needs the webfont).
- `logo-wordmark-paths.svg` — the same lockup with the letterforms drawn as stroke paths; no font dependency. Use for email, exports, other people's decks.
- `logo-mono.svg` / `logo-wordmark-paths-mono.svg` — `currentColor` versions for dark surfaces and favicons.
- `icons/` — 45 Lucide SVGs, self-hosted and served through `Icon`. Add more by dropping the SVG in under its Lucide name. ISC licence in `icons/LICENSE`.
- `fonts/` — `fonts.css` (`@font-face` rules) and `fetch-fonts.sh`. **The `.woff2` binaries are not committed** — run the script, or upload them, and the system goes fully offline.

Minimum logo size 24px; keep half the mark's width as clear space; never recolour it into the traffic-light hues.

No client logos, photography or illustration are supplied, and none were drawn — imagery in mocks is `Placeholder`, icons come from Lucide over CDN via `Icon`. Drop real client assets here only if the mock genuinely needs them, and think twice: a real logo on a napkin sketch is the fastest way to make a client think the design is finished.
