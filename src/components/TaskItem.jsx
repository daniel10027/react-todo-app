import React from "react";

/**
 * Élément d'une tâche dans la liste.
 * Props:
 * - task: {id, name, description, completed}
 * - onToggle(id)
 * - onDelete(id)
 * - onEdit(task)
 */
export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
    const handleDelete = () => {
        const ok = window.confirm(`Delete "${task.name}" ?`);
        if (ok) onDelete(task.id);
    };

    return (
        <li className={`task-item ${task.completed ? "task-item--done" : ""}`}>
            <div className="task-item__main">
                <input
                    type="checkbox"
                    className="task-item__checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    aria-label={`Mark "${task.name}" as completed`}
                />
                <div className="task-item__content" onClick={() => onEdit(task)} role="button" tabIndex={0}>
                    <h3 className="task-item__title">{task.name}</h3>
                    <p className="task-item__desc">{task.description}</p>
                </div>
            </div>
            <div className="task-item__actions">
                <button className="btn btn--ghost" onClick={() => onEdit(task)} aria-label="Edit task">
                    Edit
                </button>
                <button className="btn btn--danger" onClick={handleDelete} aria-label="Delete task">
                    Delete
                </button>
            </div>
        </li>
    );
}
