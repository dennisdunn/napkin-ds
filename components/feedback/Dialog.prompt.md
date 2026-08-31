Modal. Positioned `absolute` so it sits inside a device/browser frame in a mock rather than escaping to the viewport — give the frame `position: relative`.

```jsx
<Dialog title="Delete project?" onClose={close}
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="danger">Delete</Button></>}>
  <p>This removes all 14 files. It can't be undone.</p>
</Dialog>
```
