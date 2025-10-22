import { createSlice, nanoid } from "@reduxjs/toolkit";

/**
 * Etat initial:
 * - items: tableau de tâches {id, description, isDone}
 * - filter: 'all' | 'done' | 'not'
 */
const initialState = {
    items: [
        { id: "t1", description: "Setup Redux Toolkit", isDone: true },
        { id: "t2", description: "Build Addtask component", isDone: false },
    ],
    filter: "all",
};

const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.items.unshift(action.payload);
            },
            prepare(description) {
                return {
                    payload: {
                        id: nanoid(),
                        description: description.trim(),
                        isDone: false,
                    },
                };
            },
        },
        toggleTodo(state, action) {
            const id = action.payload;
            const t = state.items.find((x) => x.id === id);
            if (t) t.isDone = !t.isDone;
        },
        editTodo(state, action) {
            const { id, description } = action.payload;
            const t = state.items.find((x) => x.id === id);
            if (t && description?.trim()) {
                t.description = description.trim();
            }
        },
        removeTodo(state, action) {
            const id = action.payload;
            state.items = state.items.filter((x) => x.id !== id);
        },
        setFilter(state, action) {
            state.filter = action.payload; // 'all' | 'done' | 'not'
        },
        clearAll(state) {
            state.items = [];
        },
    },
});

export const { addTodo, toggleTodo, editTodo, removeTodo, setFilter, clearAll } =
    todosSlice.actions;

// Selectors
export const selectFilter = (state) => state.todos.filter;
export const selectTodos = (state) => {
    const { items, filter } = state.todos;
    if (filter === "done") return items.filter((t) => t.isDone);
    if (filter === "not") return items.filter((t) => !t.isDone);
    return items;
};

export default todosSlice.reducer;
