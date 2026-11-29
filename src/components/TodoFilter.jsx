
function TodoFilter({ filter, onFilterChange }) {
  const filters = [
    { value: 'all', label: 'Semua' },
    { value: 'active', label: 'Belum Selesai' },
    { value: 'completed', label: 'Selesai' },
  ]

  return (
    <div className="todo-filter">
      {filters.map((item) => (
        <button
          key={item.value}
          onClick={() => onFilterChange(item.value)}
          className={filter === item.value ? 'active' : ''}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default TodoFilter