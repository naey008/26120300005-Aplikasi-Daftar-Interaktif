
import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) return

    onAdd(title.trim())
    setTitle('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan kegiatan baru..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Tambah Kegiatan</button>
    </form>
  )
}

export default TodoForm