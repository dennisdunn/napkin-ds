Square icon-only action for toolbars, card corners and table rows.

```jsx
<IconButton icon="pencil" label="Edit" />
<IconButton icon="x" label="Close" bordered={false} />
```

No shadow — it would fight with the parent card. Use `bordered={false}` inside dense rows.
