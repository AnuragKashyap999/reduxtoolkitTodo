import { createSlice, nanoid } from "@reduxjs/toolkit";

// Initial state (starting data)
const initialState = {
    todos: [{ id: 1, text: "Hello world" }]
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,

    reducers: {

        // Add new todo
        addTodo: (state, action) => {

            // Create new todo object
            const todo = {
                id: nanoid(), // generate unique id
                text: action.payload, // get text from payload
            }

            // Push new todo into todos array
            state.todos.push(todo)
        },

        // Remove todo
        removeTodo: (state, action) => {

            // Keep only those todos whose id is NOT equal to payload id
            state.todos = state.todos.filter(
                (todo) => todo.id !== action.payload
            )
        },

        // Update todo text
        updateTodo: (state, action) => {

            // Loop through all todos
            state.todos = state.todos.map((todo) =>

                // Check if todo id matches payload id
                todo.id === action.payload.id

                    // If matched:
                    // copy old todo and update only text
                    ? { ...todo, text: action.payload.text }

                    // If not matched:
                    // return old todo as it is
                    : todo
            )
        }
    }
})

export const {addTodo,removeTodo,updateTodo} =todoSlice.actions

export default todoSlice.reducer

/*
Golden Rule

✅ map() → return New Array so store the todo values in the state.todos
✅ filter() → return New Array
✅ find() → return Single Element
✅ forEach() → return No Return Value
*/ 