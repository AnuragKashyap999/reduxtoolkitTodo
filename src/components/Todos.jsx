import { useState } from 'react'
import {useSelector, useDispatch} from 'react-redux'
import { removeTodo, updateTodo } from '../Features/todo/todoSlice'

function Todos() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const [editText,setEditText] = useState(null)
  const [editId ,setEditId] = useState()
  
  const handleEdit = (todo)=>{
    setEditId(todo.id)
    setEditText(todo.text)
  }
  
  const handleSave =(todo)=>{
    // Empty Save Prevent
    if (!editText.trim()) return
    dispatch(updateTodo(todo.id,
      editText
    ))
    setEditId(null)
    setEditText('')
  }

  return (
   <>
  <div className="text-center text-xl font-bold mb-4">
    Todos
  </div>

  <div className="flex flex-col items-center text-xl font-bold gap-4">
    {todos.map((todo) => (
      <ul key={todo.id}>
        <div className="flex items-center gap-2">
          {editId === todo.id ? (
            <input
              type="text"
              className="input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
          ) : (
            <li>{todo.text}</li>
          )}

          <button
            className="btn btn-soft"
            onClick={() =>
              editId === todo.id
                ? handleSave(todo)
                : handleEdit(todo)
            }
          >
            {editId === todo.id ? "Save" : "Edit"}
          </button>

          <button
            className="btn btn-error"
            onClick={() => dispatch(removeTodo(todo.id))}
          >
            Delete
          </button>
        </div>
      </ul>
    ))}
  </div>
</>
  )
}

export default Todos
