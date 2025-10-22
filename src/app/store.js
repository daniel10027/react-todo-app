import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todos/todosSlice";

/**
 * Store Redux configuré avec Redux Toolkit.
 * - Slice: todos
 */
const store = configureStore({
    reducer: {
        todos: todosReducer,
    },
});

export default store;
