The surface everything is drawn on. Also mounts `SketchFilter`, so anything inside can use `className="sk-rough"`.

```jsx
<NapkinSheet tilt={-0.4} style={{ width: 960 }}>
  <Heading level={1}>Dashboard</Heading>
</NapkinSheet>
```

Page background should be `.sk-napkin` or a plain table tone so the sheet reads as a separate object.
