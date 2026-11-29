
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  return (
    <div className="app">
      <h1>Daftar Kegiatan</h1>
      <p>Atur kegiatanmu agar lebih terorganisir.</p>

      <p>Aplikasi To-Do List sedang disiapkan.</p>
    </div>
  )
}

export default App
