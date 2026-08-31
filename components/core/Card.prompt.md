The system's container: a drawn rectangle with a hard 4px offset shadow, as if traced twice.

```jsx
<Card title="Weekly volume" subtitle="Last 7 days" actions={<IconButton icon="more-horizontal" label="More" />}>
  <ChartPlaceholder kind="bars" height={140} />
</Card>
```

Vary `radius` between neighbouring cards. `tilt` is for pinned/sticky-feeling cards only — never a grid of tilted cards.
