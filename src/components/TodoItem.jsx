
import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleSave = () => {
    if (!editTitle.trim()) return

    onUpdate(todo.id, editTitle.trim())
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(todo.title)
    setIsEditing(false)
  }

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
          />

          <button onClick={handleSave}>Simpan</button>
          <button onClick={handleCancel}>Batal</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />

          <span
            className={todo.completed ? 'completed' : ''}
          >
            {todo.title}
          </span>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => onDelete(todo.id)}>
            Hapus
          </button>
        </>
      )}
    </div>
  )
}

export default TodoItem