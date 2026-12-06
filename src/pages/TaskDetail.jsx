
import { Link, useParams } from "react-router-dom";

function TaskDetail() {
  const { id } = useParams();

  const tasks = [
    {
      id: 1,
      title: "Complete project documentation",
      category: "University",
      date: "December 7, 2026",
      priority: "High",
      status: "In Progress",
      description:
        "Complete the project documentation and review all required sections before submission.",
    },
    {
      id: 2,
      title: "Review weekly assignments",
      category: "Study",
      date: "December 8, 2026",
      priority: "Medium",
      status: "Pending",
      description:
        "Review weekly learning materials and complete all outstanding assignments.",
    },
    {
      id: 3,
      title: "Organize personal schedule",
      category: "Personal",
      date: "December 9, 2026",
      priority: "Low",
      status: "Completed",
      description:
        "Organize daily activities and prepare a more structured personal schedule.",
    },
    {
      id: 4,
      title: "Prepare presentation slides",
      category: "University",
      date: "December 10, 2026",
      priority: "High",
      status: "In Progress",
      description:
        "Prepare presentation slides and organize the main points for the upcoming presentation.",
    },
  ];

  const task = tasks.find((item) => item.id === Number(id));

  if (!task) {
    return (
      <div className="not-found-content">
        <h1>Task Not Found</h1>
        <p>The task you are looking for does not exist.</p>
        <Link to="/tasks">Back to My Tasks</Link>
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
            <strong>{task.date}</strong>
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
