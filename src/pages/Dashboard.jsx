
import { useState } from "react";
import { getTasks } from "../utils/taskStorage";
import ApiPosts from "./ApiPosts";

function Dashboard() {
  const [tasks] = useState(() => getTasks());

  // Menghitung jumlah tugas berdasarkan status
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  // Data ringkasan Dashboard
  const summary = [
    {
      title: "Total Tasks",
      count: totalTasks,
      description: "All your tasks",
    },
    {
      title: "Completed",
      count: completedTasks,
      description: "Tasks finished",
    },
    {
      title: "In Progress",
      count: inProgressTasks,
      description: "Currently working",
    },
    {
      title: "Pending",
      count: pendingTasks,
      description: "Waiting to start",
    },
  ];

  // Mendapatkan tanggal hari ini dalam format YYYY-MM-DD
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Mengambil maksimal 5 tugas yang belum selesai
  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.date &&
        task.date >= todayString &&
        task.status !== "Completed"
    )
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  // Mengubah tanggal menjadi label yang mudah dibaca
  const formatDate = (date) => {
    if (date === todayString) {
      return "Today";
    }

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tomorrowString = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, "0"),
      String(tomorrow.getDate()).padStart(2, "0"),
    ].join("-");

    if (date === tomorrowString) {
      return "Tomorrow";
    }

    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <p className="section-subtitle">YOUR OVERVIEW</p>
          <h1>Good day!</h1>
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
          {upcomingTasks.length > 0 ? (
            upcomingTasks.map((task) => (
              <div className="upcoming-card" key={task.id}>
                <div className="task-indicator"></div>

                <div className="upcoming-info">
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
              </div>
            ))
          ) : (
            <div className="empty-tasks">
              <h3>No upcoming tasks</h3>
              <p>
                You're all caught up! Add a new task to plan your day.
              </p>
            </div>
          )}
        </div>
      </section>

        <ApiPosts />
    </div>
  );
}

export default Dashboard;
