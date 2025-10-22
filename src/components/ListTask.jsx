import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectTodos, selectFilter, setFilter, clearAll } from "../features/todos/todosSlice";
import Task from "./Task";

/**
 * ListTask
 * - Affiche les tâches filtrées
 * - Contrôles de filtre: All / Done / Not
 */
export default function ListTask() {
    const dispatch = useDispatch();
    const tasks = useSelector(selectTodos);
    const filter = useSelector(selectFilter);

    const filters = [
        { key: "all", label: "All" },
        { key: "done", label: "Done" },
        { key: "not", label: "Not" },
    ];

    return (
        <section className="card listtask">
            <header className="listtask__header">
                <div className="filters">
                    {filters.map((f) => (
                        <button
                            key={f.key}
                            className={`chip ${filter === f.key ? "chip--active" : ""}`}
                            onClick={() => dispatch(setFilter(f.key))}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                <div className="right-actions">
                    <button className="btn btn--ghost" onClick={() => dispatch(clearAll())}>
                        Clear all
                    </button>
                </div>
            </header>

            {!tasks.length ? (
                <div className="empty">No tasks to display.</div>
            ) : (
                <ul className="tasks">
                    {tasks.map((t) => (
                        <Task key={t.id} task={t} />
                    ))}
                </ul>
            )}
        </section>
    );
}
