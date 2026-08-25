# ⚛️ React Learning Notes

My notes while learning React fundamentals.

## What is React?

React is a JavaScript library used to build **user interfaces** using reusable **components**.

```text
React App
   ↓
Components
   ↓
UI
```

---

## 🛠️ Vite vs Create React App

### Vite

Vite is a modern **build tool and development server** commonly used to create React projects.

```bash
npm create vite@latest
```

It provides a fast development environment and handles the build process.

### Create React App

Older tutorials often use:

```bash
npx create-react-app my-app
```

**Create React App (CRA) is deprecated and is no longer recommended for new React projects. It can also be slower to start and includes tooling that may be unnecessary for modern React development. Vite provides a faster and more lightweight development experience, so it is commonly preferred for new React projects.**


---

## 📦 Bundler / Build Tool

A build tool processes our project files and prepares them for the browser.

```text
React files
   ↓
Build tool
   ↓
Optimized application
   ↓
Browser
```

Examples: **Vite, Webpack**

---

## 🔄 Transpiler / Code Transformation

JSX is not directly understood by the browser.

```jsx
<h1>Hello</h1>
```

React tooling transforms JSX into JavaScript that can be processed by the browser.

```text
JSX → JavaScript → Browser
```

---

## 🧩 JSX

JSX allows us to write HTML-like syntax inside JavaScript.

```jsx
function App() {
  return <h1>Hello World</h1>;
}
```

JSX is easier to write and read than manually creating elements.

---

## 🏗️ React.createElement()

React can create elements without JSX:

```js
createElement(
  "h1",
  null,
  "Hello World"
);
```

Conceptually, JSX:

```jsx
<h1>Hello World</h1>
```

represents the same UI.

### Important:

```text
type     → what element?
props    → its properties
children → what's inside?
```

Example:

```js
createElement(
  "a",
  { href: "https://google.com" },
  "Visit Google"
);
```

`createElement()` is useful for understanding React internally, but **JSX is normally preferred**.

---

## 🧠 JavaScript Expressions in JSX

Inside JSX, `{}` allows us to use **JavaScript expressions**.

An expression is something that **produces a value**.

```jsx
{name}
{age + 1}
{user.name}
{getName()}
{age > 18 ? "Adult" : "Minor"}
```

### Why not `if/else`?

`if/else` is a **statement**, not an expression. It doesn't directly produce a value.

❌ Not valid:

```jsx
<h1>{if (age > 18) "Adult"}</h1>
```

✅ Use a ternary:

```jsx
<h1>{age > 18 ? "Adult" : "Minor"}</h1>
```

Or use `if` outside JSX:

```js
if (age > 18) {
  return <h1>Adult</h1>;
}
```

### Remember:

```text
{} in JSX
   ↓
JavaScript expression
   ↓
Must produce a value
```

---

## 🧱 Components

Components are reusable pieces of UI.

```jsx
function Welcome() {
  return <h1>Welcome!</h1>;
}
```

Components can be combined:

```text
App
├── Navbar
├── Home
├── Card
└── Footer
```

---

## 📦 Props

Props are data passed from a parent component to a child.

```jsx
function User({ name }) {
  return <h1>Hello {name}</h1>;
}

<User name="Mariya" />
```

---

## 🔄 State

State is data that a component can manage and change.

```jsx
const [count, setCount] = useState(0);
```

When state changes, React updates the UI.

---

## 🎯 Core Concepts to Learn

1. JavaScript ES6+
2. JSX
3. Components
4. Props
5. State
6. Events
7. Conditional rendering
8. Lists & `map()`
9. Forms
10. `useState`
11. `useEffect`
12. API calls
13. React Router
14. Context API
15. Custom Hooks

---

## 🧠 My Mental Model

```text
JavaScript
    ↓
JSX
    ↓
React Elements
    ↓
React
    ↓
DOM
    ↓
Browser UI
```

**Goal:** Don't just memorize React syntax. Understand what React is doing with the code I write.
