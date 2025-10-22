import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editTodo, removeTodo, toggleTodo } from "../features/todos/todosSlice";

/**
 * Task
 * - Affiche une tâche avec: toggle done, edit inline, delete
 * Props:
 * - task: {id, description, isDone}
 */
export default function Task({ task }) {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(task.description);
    const [error, setError] = useState("");

    const handleSave = () => {
        if (!value.trim()) {
            setError("Description is required.");
            return;
        }
        dispatch(editTodo({ id: task.id, description: value }));
        setIsEditing(false);
        setError("");
    };

    const handleDelete = () => {
        const ok = window.confirm(`Delete task: "${task.description}" ?`);
        if (ok) dispatch(removeTodo(task.id));
    };

    return (
        <li className={`task ${task.isDone ? "task--done" : ""}`}>
            <div className="task__left">
                <input
                    type="checkbox"
                    checked={task.isDone}
                    onChange={() => dispatch(toggleTodo(task.id))}
                    aria-label={`Mark "${task.description}" as ${task.isDone ? "not done" : "done"}`}
                />
                {!isEditing ? (
                    <span className="task__text" onDoubleClick={() => setIsEditing(true)}>
            {task.description}
          </span>
                ) : (
                    <div className="task__edit">
                        <input
                            className={`input ${error ? "is-invalid" : ""}`}
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            autoFocus
                        />
                        <button className="btn" onClick={handleSave}>Save</button>
                        <button className="btn btn--ghost" onClick={() => { setIsEditing(false); setValue(task.description); setError(""); }}>
                            Cancel
                        </button>
                    </div>
                )}
            </div>

            <div className="task__right">
                {!isEditing && (
                    <>
                        <button className="btn btn--ghost" onClick={() => setIsEditing(true)}>Edit</button>
                        <button className="btn btn--danger" onClick={handleDelete}>Delete</button>
                    </>
                )}
            </div>

            {error && <div className="error">{error}</div>}
        </li>
    );
}
