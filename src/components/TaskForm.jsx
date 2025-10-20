import React, { useEffect, useMemo, useState } from "react";
import { uuid } from "../utils/uuid";

/**
 * Formulaire de création/édition de tâche.
 * Props:
 * - mode: "create" | "edit"
 * - initialTask?: { id, name, description, completed }
 * - onSubmit(task)
 * - onCancel?()
 */
export default function TaskForm({ mode = "create", initialTask, onSubmit, onCancel }) {
    const isEdit = mode === "edit";
    const [name, setName] = useState(initialTask?.name ?? "");
    const [description, setDescription] = useState(initialTask?.description ?? "");
    const [errors, setErrors] = useState({});

    const title = useMemo(
        () => (isEdit ? "Edit Task" : "Add a New Task"),
        [isEdit]
    );
    const submitLabel = isEdit ? "Update Task" : "Add Task";

    useEffect(() => {
        // Met à jour si l'initialTask évolue (changement d'item en cours d'édition)
        if (isEdit && initialTask) {
            setName(initialTask.name ?? "");
            setDescription(initialTask.description ?? "");
            setErrors({});
        }
    }, [isEdit, initialTask]);

    const validate = () => {
        const e = {};
        if (!name.trim()) e.name = "Task name is required.";
        if (!description.trim()) e.description = "Task description is required.";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const base = {
            id: isEdit ? initialTask.id : uuid(),
            name: name.trim(),
            description: description.trim(),
            completed: isEdit ? !!initialTask.completed : false,
            createdAt: isEdit ? initialTask.createdAt : Date.now(),
            updatedAt: Date.now(),
        };
        onSubmit(base);
        if (!isEdit) {
            setName("");
            setDescription("");
            setErrors({});
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit} noValidate>
            <h2 className="task-form__title">{title}</h2>

            <div className="task-form__row">
                <label className="task-form__label" htmlFor="task-name">Task name</label>
                <input
                    id="task-name"
                    className={`task-form__input ${errors.name ? "is-invalid" : ""}`}
                    type="text"
                    placeholder="e.g. Ship the weekly report"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <span className="task-form__error">{errors.name}</span>}
            </div>

            <div className="task-form__row">
                <label className="task-form__label" htmlFor="task-desc">Description</label>
                <textarea
                    id="task-desc"
                    className={`task-form__textarea ${errors.description ? "is-invalid" : ""}`}
                    placeholder="Add some details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                />
                {errors.description && (
                    <span className="task-form__error">{errors.description}</span>
                )}
            </div>

            <div className="task-form__actions">
                {isEdit && (
                    <button type="button" className="btn btn--ghost" onClick={onCancel}>
                        Cancel
                    </button>
                )}
                <button type="submit" className="btn">{submitLabel}</button>
            </div>
        </form>
    );
}
