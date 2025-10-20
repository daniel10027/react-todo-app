# React To-Do List

![Application Preview](./img.png)

A professional To-Do List application built with **Create React App**.
It allows users to **add**, **edit**, **delete**, and **mark tasks as completed**, featuring **form validation** and **browser-side persistence** via `localStorage`.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Quick Start](#quick-start)
5. [NPM Scripts](#npm-scripts)
6. [Project Structure](#project-structure)
7. [Architecture & Design Decisions](#architecture--design-decisions)
8. [State Management & Data Model](#state-management--data-model)
9. [Components & API](#components--api)
10. [Form Validation](#form-validation)
11. [Persistence with LocalStorage](#persistence-with-localstorage)
12. [Accessibility & UX](#accessibility--ux)
13. [Style & Design](#style--design)
14. [Customization & Options](#customization--options)
15. [Deployment](#deployment)
16. [Troubleshooting](#troubleshooting)
17. [Roadmap](#roadmap)
18. [License](#license)

---

## Overview

* Add new tasks with validation.
* Edit existing tasks by clicking the item or using the Edit button.
* Delete tasks with a confirmation prompt.
* Mark tasks as completed or active via checkbox.
* Filter tasks by All / Active / Completed.
* Automatically persist tasks between sessions via `localStorage`.
* Clean, responsive, dark-themed interface.

---

## Tech Stack

* **React 18** (Create React App)
* **JavaScript (ES2020+)** with **JSX**
* **CSS** (no framework, modular structure)
* **LocalStorage** for persistence
* No additional dependencies required

---

## Prerequisites

* **Node.js** ≥ 18
* **npm** ≥ 9

Check your versions:

```bash
node -v
npm -v
```

---

## Quick Start

If starting from scratch:

```bash
npx create-react-app todo-app
cd todo-app
```

Clean up default CRA files:

```bash
rm src/App.css src/App.test.js src/logo.svg src/reportWebVitals.js src/setupTests.js
mkdir -p src/components src/hooks src/utils src/styles
```

Then install dependencies and start the app:

```bash
npm install
npm start
```

Open your browser at [http://localhost:3000](http://localhost:3000).

---

## NPM Scripts

* `npm start` — Run the development server.
* `npm run build` — Build the production-ready version in the `build/` folder.
* `npm test` — Run the test suite (optional).
* `npm run eject` — Expose CRA configuration (irreversible, not recommended).

---

## Project Structure

```
todo-app/
  README.md
  package.json
  public/
    index.html
    favicon.ico
    img.png
  src/
    App.jsx
    index.js
    styles/
      index.css
      App.css
    hooks/
      useLocalStorage.js
    utils/
      uuid.js
    components/
      FilterBar.jsx
      TaskForm.jsx
      TaskItem.jsx
      TaskList.jsx
```

---

## Architecture & Design Decisions

* **Separation of Concerns**:

    * `App.jsx` — manages global state, filtering, and persistence.
    * `TaskForm` — handles creation/editing with validation.
    * `TaskList` — displays tasks or an empty state message.
    * `TaskItem` — represents individual tasks with actions.
    * `FilterBar` — handles task filtering.
    * `useLocalStorage` — encapsulates persistence logic.
* No external state management (Redux, Zustand) for simplicity.
* IDs generated locally via `utils/uuid.js`.

---

## State Management & Data Model

Main state is stored in `App.jsx` via `useLocalStorage`:

```ts
type Task = {
  id: string;
  name: string;
  description: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};
```

### Supported Actions

* `addTask(task: Task)`
* `updateTask(updated: Task)`
* `removeTask(id: string)`
* `toggleCompleted(id: string)`
* `setFilter('all' | 'active' | 'completed')`
* `setEditingTask(task | null)`

Filtering is performed on the client side using `useMemo` for performance.

---

## Components & API

### `App.jsx`

* Role: main container, persistence, and filter logic.
* State:

    * `tasks: Task[]`
    * `filter: 'all' | 'active' | 'completed'`
    * `editingTask: Task | null`

### `TaskForm.jsx`

* Role: create and edit tasks with validation.
* Props:

    * `mode: 'create' | 'edit'`
    * `initialTask?: Task`
    * `onSubmit(task: Task)`
    * `onCancel?()`

### `TaskList.jsx`

* Role: render the list of tasks or empty state.
* Props:

    * `tasks: Task[]`
    * `onToggle(id: string)`
    * `onDelete(id: string)`
    * `onEdit(task: Task)`

### `TaskItem.jsx`

* Role: render one task with actions.
* Props:

    * `task: Task`
    * `onToggle(id: string)`
    * `onDelete(id: string)`
    * `onEdit(task: Task)`
* Behavior:

    * Clicking content opens edit mode.
    * Checkbox toggles completion.
    * Delete prompts confirmation.

### `FilterBar.jsx`

* Role: filter between All, Active, and Completed.
* Props:

    * `value: string`
    * `onChange(next: string)`

---

## Form Validation

Validation is handled inside `TaskForm`:

* Both `name` and `description` are required.
* Error messages appear under invalid fields.
* Form uses `noValidate` to customize the error experience.
* Fields with errors are outlined in red.

Example:

* If the task name is empty, an error message appears below the input.

---

## Persistence with LocalStorage

The `useLocalStorage(key, initialValue)` hook:

* Loads value from storage on mount (`JSON.parse`).
* Saves data on every change (`JSON.stringify`).
* Silently handles serialization or quota errors.

Key used: `tasks-v1`.

To reset data during development:

```js
localStorage.removeItem('tasks-v1');
```

---

## Accessibility & UX

* Buttons and checkboxes include `aria-label` attributes.
* Clicking on a task opens edit mode for convenience.
* Confirmation dialog prevents accidental deletion.
* Completed tasks appear visually distinct (dimmed, green border).

---

## Style & Design

* Dark theme for comfortable viewing.
* Rounded cards, subtle contrasts, clear typography.
* Modular CSS class naming convention (`task-form__`, `task-item__`).
* Easily customizable or replaceable by frameworks like TailwindCSS.

Main style files:

* `src/styles/index.css` — resets, buttons, chips.
* `src/styles/App.css` — layout, panels, form, list styling.

---

## Customization & Options

Optional improvements:

* Add a `dueDate` field and sort by deadline.
* Add priority levels and sorting by priority.
* Implement text search.
* Toggle light/dark mode.
* Add unit tests with React Testing Library.
* Add i18n (translations).

---

## Deployment

Build the production version:

```bash
npm run build
```

The `build/` folder contains static files for deployment on:

* **Netlify:** drag and drop the `build/` folder.
* **Vercel:** run `vercel deploy` or connect your Git repo.
* **GitHub Pages:** use `gh-pages` or GitHub Actions to publish.

---

## Troubleshooting

* **Blank page:**

    * Check browser console for JavaScript errors.
    * Clear `localStorage` and reload.

* **Styles not applied:**

    * Ensure imports exist in `index.js` and `App.jsx`.
    * Paths must match: `import "./styles/index.css";` and `import "./styles/App.css";`.

* **Persistence not working:**

    * Disable Private Browsing (it blocks `localStorage`).
    * Remove corrupted key: `localStorage.removeItem('tasks-v1')`.

---

## Roadmap

* Add multi-criteria sorting.
* Keyboard shortcuts for quick task creation.
* Unit & integration tests.
* Theme persistence.
* JSON import/export of tasks.

---

## License

This project is provided for educational purposes.
You are free to use, modify, and distribute it for personal or academic use.
For commercial use, ensure proper legal compliance and attribution.# react-todo-app
