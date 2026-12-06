
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTasks, updateTask, deleteTask } from "../utils/taskStorage";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState(() => getTasks());

  const task = tasks.find(
    (item) => String(item.id) === String(id)
  );

  const handleStatusChange = (event) => {
    const newStatus = event.target.value;

    try {
      const updatedTasks = updateTask(task.id, {
        status: newStatus,
      });

      setTasks(updatedTasks);
    } catch (error) {
      console.error("Failed to update task status:", error);
      alert("Unable to update task status. Please try again.");
    }
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      deleteTask(task.id);
      navigate("/tasks");
    } catch (error) {
      console.error("Failed to delete task:", error);
      alert("Unable to delete task. Please try again.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!task) {
    return (
      <div className="task-detail-page">
        <div className="not-found-content">
          <h1>Task Not Found</h1>
          <p>The task you are looking for does not exist.</p>
          <Link to="/tasks">Back to My Tasks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="task-detail-page">
      <div className="page-heading">
        <div>
          <p className="section-subtitle">TASK INFORMATION</p>
          <h1>Task Detail</h1>
          <p>View and manage the information about your task.</p>
        </div>

        <Link to="/tasks" className="back-button">
          ← Back to My Tasks
        </Link>
      </div>

      <div className="task-detail-card">
        <div className="detail-title-section">
          <span className="detail-category">{task.category}</span>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
        </div>

        <div className="detail-information">
          <div className="detail-item">
            <span>Due Date</span>
            <strong>{formatDate(task.date)}</strong>
          </div>

          <div className="detail-item">
            <span>Priority</span>
            <strong>{task.priority}</strong>
          </div>

          <div className="detail-item">
            <span>Status</span>
            <select
              className="status-select"
              value={task.status}
              onChange={handleStatusChange}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="detail-item">
            <span>Task ID</span>
            <strong>#{task.id}</strong>
          </div>
        </div>

        <div className="detail-actions">
          <button
            type="button"
            className="detail-delete-button"
            onClick={handleDelete}
          >
            <span>🗑</span> Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
