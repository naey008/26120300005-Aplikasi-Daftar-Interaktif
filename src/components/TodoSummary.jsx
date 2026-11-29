
function TodoSummary({ todos }) {
  const totalTodos = todos.length

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length

  const activeTodos = totalTodos - completedTodos

  return (
    <div className="todo-summary">
      <div className="summary-item">
        <h3>{totalTodos}</h3>
        <p>Total Kegiatan</p>
      </div>

      <div className="summary-item">
        <h3>{activeTodos}</h3>
        <p>Belum Selesai</p>
      </div>

      <div className="summary-item">
        <h3>{completedTodos}</h3>
        <p>Sudah Selesai</p>
      </div>
    </div>
  )
}

export default TodoSummary