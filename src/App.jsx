import React, { useMemo, useState } from "react";
import "./styles/App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import useLocalStorage from "./hooks/useLocalStorage";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks-v1", []);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter(t => !t.completed);
    if (filter === "completed") return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  const addTask = (task) => setTasks(prev => [ { ...task }, ...prev ]);
  const updateTask = (updated) => { setTasks(prev => prev.map(t => t.id === updated.id ? updated : t)); setEditingTask(null); };
  const removeTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
  const toggleCompleted = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const startEdit = (task) => setEditingTask(task);
  const cancelEdit = () => setEditingTask(null);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">To-Do List</h1>
        <p className="app__subtitle">Add • Edit • Delete • Complete — Persisted with localStorage</p>
      </header>

      <section className="app__panel">
        <TaskForm
          key={editingTask ? `edit-${editingTask.id}` : "create"}
          mode={editingTask ? "edit" : "create"}
          initialTask={editingTask}
          onSubmit={editingTask ? updateTask : addTask}
          onCancel={editingTask ? cancelEdit : undefined}
        />
      </section>

      <section className="app__panel">
        <FilterBar value={filter} onChange={setFilter} />
      </section>

      <section className="app__panel">
        <TaskList tasks={filteredTasks} onToggle={toggleCompleted} onDelete={removeTask} onEdit={startEdit} />
      </section>

      <footer className="app__footer">
        <small>{tasks.length} task{tasks.length !== 1 ? "s" : ""} in storage • Filter: {filter}</small>
      </footer>
    </div>
  );
}
