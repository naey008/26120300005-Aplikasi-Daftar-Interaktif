
import { useState } from "react";
import { Link } from "react-router-dom";
import { getTasks, deleteTask } from "../utils/taskStorage";

function MyTasks() {
  const [tasks, setTasks] = useState(() => getTasks());

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  const handleDelete = (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      const updatedTasks = deleteTask(taskId);
      setTasks(updatedTasks);
    } catch (error) {
      console.error("Failed to delete task:", error);
      alert("Unable to delete task. Please try again.");
    }
  };

  return (
    <div className="tasks-page">
      <div className="page-heading">
        <div>
          <p className="section-subtitle">YOUR WORKSPACE</p>
          <h1>My Tasks</h1>
          <p>Keep track of everything you need to get done.</p>
        </div>

        <Link to="/add-task" className="add-task-button">
          + Add New Task
        </Link>
      </div>

      <div className="task-list-container">
        <div className="task-list-header">
          <h2>All Tasks</h2>
          <span>{tasks.length} tasks</span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-tasks">
            <h3>No tasks yet</h3>
            <p>Start organizing your day by adding a new task.</p>
            <Link to="/add-task" className="add-task-button">
              + Create Your First Task
            </Link>
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-row" key={task.id}>
                <div className="task-main-info">
                  <h3>{task.title}</h3>
                  <p>{task.category}</p>
                </div>

                <span className="task-date">
                  {formatDate(task.date)}
                </span>

                <span
                  className={`priority priority-${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>

                <span
                  className={`status status-${task.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {task.status}
                </span>

                <div className="task-actions">
                  <Link
                    to={`/tasks/${task.id}`}
                    className="view-task-link"
                  >
                    View →
                  </Link>

                  <button
                    type="button"
                    className="delete-task-button"
                    onClick={() => handleDelete(task.id)}
                    aria-label={`Delete ${task.title}`}
                    title="Delete task"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyTasks;
