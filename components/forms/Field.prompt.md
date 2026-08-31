Label + control + hint/error stack. Every form control in a mock should be wrapped in one.

```jsx
<Field label="Project name" hint="Shown to the whole team" htmlFor="p">
  <Input id="p" placeholder="Untitled" />
</Field>
```

Labels are single words or short noun phrases, sentence case.
