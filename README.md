## React Quick Notes

* **Component names** must start with a capital letter.
* **JSX** is stricter than HTML — every element needs a closing tag.
* **Self-closing tags:** `<input></input>` → `<input />`
* **Fragments:** `<>...</>` group elements without adding an extra `<div>`.
* **Props destructuring:**

  ```js
  const message = props.message;
  const sender = props.sender;
  ```

  → `const { message, sender } = props;`
