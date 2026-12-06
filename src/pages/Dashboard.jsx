
function Dashboard() {
  const summary = [
    { title: "Total Tasks", count: 12, description: "All your tasks" },
    { title: "Completed", count: 5, description: "Tasks finished" },
    { title: "In Progress", count: 4, description: "Currently working" },
    { title: "Pending", count: 3, description: "Waiting to start" },
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: "Complete project documentation",
      category: "University",
      date: "Today",
      priority: "High",
    },
    {
      id: 2,
      title: "Review weekly assignments",
      category: "Study",
      date: "Tomorrow",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Organize personal schedule",
      category: "Personal",
      date: "Friday",
      priority: "Low",
    },
  ];

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <p className="section-subtitle">YOUR OVERVIEW</p>
          <h1>Good day! ✨</h1>
          <p>Here's what's happening with your tasks today.</p>
        </div>

        <div className="welcome-decoration">✿</div>
      </div>

      <div className="summary-grid">
        {summary.map((item) => (
          <div className="summary-card" key={item.title}>
            <p>{item.title}</p>
            <h2>{item.count}</h2>
            <span>{item.description}</span>
          </div>
        ))}
      </div>

      <section className="upcoming-section">
        <div className="section-heading">
          <div>
            <p className="section-subtitle">STAY ON TRACK</p>
            <h2>Upcoming Tasks</h2>
          </div>
          <span className="task-count">
            {upcomingTasks.length} tasks
          </span>
        </div>

        <div className="upcoming-list">
          {upcomingTasks.map((task) => (
            <div className="upcoming-card" key={task.id}>
              <div className="task-indicator"></div>

              <div className="upcoming-info">
                <h3>{task.title}</h3>
                <p>{task.category}</p>
              </div>

              <span className="task-date">{task.date}</span>

              <span
                className={`priority priority-${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
