# 📝 Todo List

A simple and interactive **Todo List** built with React to practice the fundamentals of state management and user interactions.

## ✨ Features

* ➕ Add new tasks
* ✅ Mark tasks as completed
* 🗑️ Delete individual tasks
* 🧹 Clear all tasks at once
* 🔢 Display the total number of tasks
* 📱 Responsive and clean UI

## 🛠️ Built With

* **React**
* **JavaScript**
* **CSS**
* **Vite**

## 🧠 React Concepts Practiced

This project was built while learning the basics of React, with a focus on:

* `useState`
* State management
* Controlled inputs
* `onChange` and `onClick` events
* Rendering lists using `.map()`
* Updating arrays using `.map()` and `.filter()`
* Conditional styling
* JavaScript objects and arrays

## ⚙️ How It Works

Tasks are stored in React state as an array of objects:

```js
{
  id: 1,
  text: "Study React",
  completed: false
}
```

When a task is added, completed, or deleted, the state is updated and React automatically re-renders the UI.

## 🚀 Run Locally

```bash
git clone <your-repository-url>
cd todo-list
npm install
npm run dev
```

Then open the local development URL provided by Vite.

## 🎯 Purpose

This project is part of my hands-on React learning journey. The goal was to understand how `useState` can be used to build interactive applications rather than just following tutorials.

---

**Next goal:** Continue building small React projects and gradually introduce more React concepts. 🚀
