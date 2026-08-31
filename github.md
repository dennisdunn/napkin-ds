repo: dennisdunn/napkin-ds
branch: main
path:

## Last sync

date: 2026-08-31T21:40:00Z

### Updated in this project
- Imported the full Napkin Design System source: tokens, components, guidelines, UI kits and slides.
- Added a project thumbnail and a "Review sheet" template for consuming projects.
- Tagged uncategorised motion/tilt tokens with `@kind other` so the compiler classifies them.
- Self-hosted the five missing `.woff2` font binaries and removed the Google Fonts CDN import.
- Self-hosted 45 Lucide icon SVGs in `assets/icons/`; `Icon.jsx` no longer fetches from unpkg.
- Fixed the card / UI-kit / slide HTML pages: pinned React 18.3.1 + Babel 7.29.0 (unpinned Babel 8 broke every page) and guarded the bundle lookup against cross-origin window entries.

## Screen map

| Screen / artifact | Repo files |
| --- | --- |
| Tokens + `styles.css` | `styles.css`, `tokens/*.css` |
| Foundation cards | `guidelines/*.html` |
| Components (core, forms, feedback, navigation, wireframe) | `components/**` |
| App UI kit | `ui_kits/app/*` |
| Website UI kit | `ui_kits/website/*` |
| Slide layouts | `slides/*` |
| Logos | `assets/*.svg` |
| Review sheet template | `templates/review-sheet/` (authored here, composes `components/wireframe` + `components/core`) |
| App mock template | `templates/app-mock/` (wraps `ui_kits/app/*`) |
| Site mock template | `templates/site-mock/` (wraps `ui_kits/website/*`) |
