import React from "react";
import "./styles/App.css";
import Addtask from "./components/Addtask";
import ListTask from "./components/ListTask";

/**
 * App (container)
 * - Ne gère pas d'état local pour les tâches: tout passe par Redux
 */
export default function App() {
    return (
        <div className="app">
            <header className="app__header">
                <h1 className="app__title">Redux To-Do</h1>
                <p className="app__subtitle">Add • Edit • Filter • Done/Not</p>
            </header>

            <main className="app__content">
                <Addtask />
                <ListTask />
            </main>

            <footer className="app__footer">
                <small>Checkpoint: Redux • Components: Addtask, ListTask, Task</small>
            </footer>
        </div>
    );
}
