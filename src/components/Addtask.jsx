import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todosSlice";

/**
 * Addtask
 * - Ajoute une tâche via un champ texte (description)
 * - Validation: description non vide
 */
export default function Addtask() {
    const dispatch = useDispatch();
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        if (!description.trim()) {
            setError("Description is required.");
            return;
        }
        dispatch(addTodo(description));
        setDescription("");
        setError("");
    };

    return (
        <form className="card addtask" onSubmit={onSubmit} noValidate>
            <label htmlFor="desc" className="sr-only">Task description</label>
            <input
                id="desc"
                className={`input ${error ? "is-invalid" : ""}`}
                type="text"
                placeholder="e.g. Write Redux checkpoint"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button className="btn" type="submit">Add</button>
            {error && <div className="error">{error}</div>}
        </form>
    );
}
