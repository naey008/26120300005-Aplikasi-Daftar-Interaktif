
import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
  const navigation = [
    { name: "Dashboard", path: "/", icon: "⌂" },
    { name: "My Tasks", path: "/tasks", icon: "▤" },
    { name: "Add New Task", path: "/add-task", icon: "+" },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <h2>dayflow</h2>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <nav className="navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">G</div>
          <div className="profile-info">
            <strong>Guest User</strong>
            <span>Personal Workspace</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="topbar-greeting">PERSONAL WORKSPACE</p>
            <h3>Manage your day</h3>
          </div>

          <div className="topbar-date">
            ✦ Stay productive today
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default MainLayout;
