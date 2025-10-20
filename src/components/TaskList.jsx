import React from "react";
import TaskItem from "./TaskItem";

/**
 * Liste des tâches + affichage état vide.
 * Props:
 * - tasks: Task[]
 * - onToggle(id)
 * - onDelete(id)
 * - onEdit(task)
 */
export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
    if (!tasks.length) {
        return (
            <div className="empty-state">
                <p>No task to display. Add your first task above </p>
            </div>
        );
    }

    return (
        <ul className="task-list">
            {tasks.map((t) => (
                <TaskItem
                    key={t.id}
                    task={t}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}
