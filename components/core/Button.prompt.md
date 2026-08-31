The system's action control: a drawn box with a hard offset shadow that lifts on hover and presses into the paper on click.

```jsx
<Button variant="primary" icon="plus">New project</Button>
<Button variant="secondary" radius="b">Cancel</Button>
```

Variants: `primary` (ink fill — one per screen), `secondary` (default), `ghost`, `danger`. Alternate `radius="a"` / `"b"` on adjacent buttons so no two outlines match — matching corners look printed, not drawn.
