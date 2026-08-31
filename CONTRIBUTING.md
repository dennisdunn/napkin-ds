# Contributing

The system has one rule that outranks every other: **it must never start to look
finished.** Contributions that improve realism — smoother corners, photography, a brand
palette, crisp icons, soft UI shadows — will be declined, however well made.

## Adding a component

1. `components/<group>/<Name>.jsx` — one named `export function <Name>(props)`, React only,
   no other dependencies. Style with `var(--*)` tokens; no hard-coded hex.
2. `components/<group>/<Name>.d.ts` — the props contract, with a comment on each prop
   explaining *when* to use it, not just its type.
3. `components/<group>/<Name>.prompt.md` — one-sentence "what & when", a short JSX example,
   then the variants worth knowing.
4. Add it to that directory's `*.card.html` specimen, showing real states — not one default
   render.
5. Add the row to the index table in `readme.md`.

## House style

- Asymmetric radii only. Alternate `--radius-a` / `--radius-b` between neighbours.
- Shadows are hard offsets in `--ink-4`. The only blurred shadow is `--shadow-napkin`.
- Red, amber and green mean stop, caution and go. Nothing else may use those hues.
- Everything else is ballpoint blue.
- No emoji, no lorem ipsum, no photography, no gradients.
