
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { getTasks } from "../utils/taskStorage";

function TaskDetail() {
  const { id } = useParams();

  const [tasks] = useState(() => getTasks());

  const task = tasks.find((item) => String(item.id) === id);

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
          <p>View the complete information about your task.</p>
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
            <strong>{task.status}</strong>
          </div>

          <div className="detail-item">
            <span>Task ID</span>
            <strong>#{task.id}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
