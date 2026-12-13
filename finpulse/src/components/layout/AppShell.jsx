import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

import { USER_NAV } from "../../config/navigation";

import "./AppShell.css";

function AppShell() {
  // Controls the mobile Sidebar drawer.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Opens or closes the Sidebar.
  const toggleSidebar = () => {
    setSidebarOpen((open) => !open);
  };

  // Closes the Sidebar.
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // Temporary logout action until authentication is connected.
  const handleLogout = () => {
    closeSidebar();

    window.alert(
      "Logout functionality will be connected after authentication is implemented."
    );
  };

  return (
    <div className="app-shell">
      {/* Shared navigation */}
      <Sidebar
        navItems={USER_NAV}
        areaLabel="My Finances"
        open={sidebarOpen}
        onClose={closeSidebar}
        onLogout={handleLogout}
      />

      {/* Main application area */}
      <div className="app-shell__main">
        {/* Shared Header */}
        <Header
          user={{
            fullName: "Pushpraj Singh",
            email: "user@example.com",
            role: "USER",
          }}
          onMenuToggle={toggleSidebar}
          onLogout={handleLogout}
        />

        {/* Current page is rendered by React Router */}
        <main className="app-shell__content">
          <Outlet />
        </main>

        {/* Shared footer */}
        <footer className="app-shell__footer">
          © {new Date().getFullYear()} FinPulse. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default AppShell;
