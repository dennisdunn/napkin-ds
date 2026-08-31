Mounts the SVG turbulence filters that the `.sk-rough` / `.sk-rough-strong` utility classes point at — put one at the root of any screen that uses them.

```jsx
<>
  <SketchFilter />
  <div className="sk-box sk-rough">wobbly edges</div>
</>
```

Only needed once per document. `Icon` ships its own copy, so pages that only use icons don't need it.
