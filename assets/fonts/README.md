# Fonts

The system is wired for **self-hosted** webfonts: `tokens/typography.css` imports
`../assets/fonts/fonts.css`, which declares `@font-face` rules pointing at `.woff2` files
in this directory. No network call to Google at render time.

Each family is declared here under a **"… Local"** name and sits first in the font stacks,
ahead of a CDN copy that acts as a safety net. So the system looks right either way, and
going fully offline is one deleted `@import` line.

**The binaries are not committed here** — they could not be downloaded in the environment
this system was authored in. Fetch them once:

```sh
sh assets/fonts/fetch-fonts.sh
```

The script reports each file as it lands and verifies the bytes are really woff2. If a
download fails it tells you and exits non-zero — grab those families by hand from
fonts.google.com, convert the `.ttf` to `.woff2`, and name them as below.

That writes five files:

| File | Family | Weight |
| --- | --- | --- |
| `caveat-latin.woff2` | Caveat | 400–700 (variable) |
| `kalam-300-latin.woff2` | Kalam | 300 |
| `kalam-400-latin.woff2` | Kalam | 400 |
| `kalam-700-latin.woff2` | Kalam | 700 |
| `cutive-mono-latin.woff2` | Cutive Mono | 400 |

All three families are **SIL Open Font License 1.1**, which permits redistribution — so
commit the `.woff2` files to your GitHub repo and the design system works fully offline for
everyone who clones it. Keep a copy of each family's `OFL.txt` alongside them if you
redistribute (grab them from the font's page on fonts.google.com).

Then delete the CDN `@import` line in `tokens/typography.css` — it is labelled — and the
system no longer touches the network. Until you do, the CDN copy renders and everything
looks correct; only the dependency remains.

## Swapping in your own hand

If you have real handwriting fonts, replace the three `@font-face` `src` values in
`fonts.css` and nothing else changes — every component reads `--font-display`,
`--font-ui` and `--font-mono`.
