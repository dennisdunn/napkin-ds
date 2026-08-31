# Fonts

The three hands, **self-hosted**. `tokens/typography.css` imports `fonts.css` here, which
declares `@font-face` rules pointing at the `.woff2` files in this directory. No network
call at render time.

| File | Family | Weight |
| --- | --- | --- |
| `caveat-latin.woff2` | Caveat | 400–700 (variable) |
| `kalam-300-latin.woff2` | Kalam | 300 |
| `kalam-400-latin.woff2` | Kalam | 400 |
| `kalam-700-latin.woff2` | Kalam | 700 |
| `cutive-mono-latin.woff2` | Cutive Mono | 400 |

All latin subsets, pulled from Google Fonts. All three families are **SIL Open Font License
1.1**, which permits redistribution — keep a copy of each family's `OFL.txt` alongside them
if you redistribute (grab them from the font's page on fonts.google.com).

`fetch-fonts.sh` re-fetches the five files if you ever need to refresh them.

## Swapping in your own hand

If you have real handwriting fonts, replace the three `@font-face` `src` values in
`fonts.css` and nothing else changes — every component reads `--font-display`,
`--font-ui` and `--font-mono`.
