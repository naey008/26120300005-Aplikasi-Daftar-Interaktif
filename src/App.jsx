
import { useState, useEffect } from 'react'
import './App.css'

import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import TodoSummary from './components/TodoSummary'

function App() {
  // State utama untuk menyimpan daftar kegiatan
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  // State untuk menyimpan filter yang sedang dipilih
  const [filter, setFilter] = useState('all')

  // Menyimpan data kegiatan ke localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Menambahkan kegiatan baru
  const handleAddTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title: title,
      completed: false,
    }

    setTodos((prevTodos) => [...prevTodos, newTodo])
  }

  // Mengubah status kegiatan
  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  // Menghapus kegiatan
  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    )
  }

  // Mengedit judul kegiatan
  const handleUpdateTodo = (id, newTitle) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, title: newTitle }
          : todo
      )
    )
  }

  // Menyaring kegiatan berdasarkan filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app">
      <h1>Daftar Kegiatan</h1>
      <p>Atur kegiatanmu agar lebih terorganisir.</p>

      <TodoSummary todos={todos} />

      <TodoForm onAdd={handleAddTodo} />

      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
      />

      <TodoList
        todos={filteredTodos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onUpdate={handleUpdateTodo}
      />
    </div>
  )
}

export default App