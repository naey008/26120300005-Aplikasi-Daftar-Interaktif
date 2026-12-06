
import { Link } from "react-router-dom";

function MyTasks() {
  const tasks = [
    {
      id: 1,
      title: "Complete project documentation",
      category: "University",
      date: "December 7, 2026",
      priority: "High",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Review weekly assignments",
      category: "Study",
      date: "December 8, 2026",
      priority: "Medium",
      status: "Pending",
    },
    {
      id: 3,
      title: "Organize personal schedule",
      category: "Personal",
      date: "December 9, 2026",
      priority: "Low",
      status: "Completed",
    },
    {
      id: 4,
      title: "Prepare presentation slides",
      category: "University",
      date: "December 10, 2026",
      priority: "High",
      status: "In Progress",
    },
  ];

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

        <div className="task-list">
          {tasks.map((task) => (
            <div className="task-row" key={task.id}>
              <div className="task-main-info">
                <h3>{task.title}</h3>
                <p>{task.category}</p>
              </div>

              <span className="task-date">{task.date}</span>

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

              <Link
                to={`/tasks/${task.id}`}
                className="view-task-link"
              >
                View →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyTasks;
