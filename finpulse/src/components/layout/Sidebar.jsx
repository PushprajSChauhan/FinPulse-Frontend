import { NavLink } from "react-router-dom";

import AppIcon from "../ui/AppIcon";
import "./Sidebar.css";

function Sidebar({
  navItems = [],
  areaLabel = "My Finances",
  open = false,
  onClose = () => {},
  onLogout
}) {
  return (
    <>
      {/* Background overlay for mobile drawer */}
      {open && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation menu"
          onClick={onClose}
        />
      )}

      <aside
        className={`sidebar ${open ? "sidebar--open" : ""}`}
        aria-label="Main navigation"
      >
        {/* Brand section */}
        <div className="sidebar__brand">
          <span className="sidebar__logo">F</span>

          <span className="sidebar__name">
            FinPulse
          </span>

          <button
            type="button"
            className="sidebar__close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <AppIcon name="close" size={20} />
          </button>
        </div>

        {/* Navigation section heading
        <p className="sidebar__section">
          {areaLabel}
        </p> */}

        {/* Dynamic navigation items */}
        <nav aria-label="Primary navigation">
          <ul className="sidebar__nav">

            {navItems.map((item) => (
              <li key={item.route}>

                <NavLink
                  to={item.route}
                  end
                  className={({ isActive }) =>
                    `sidebar__link ${
                      isActive ? "sidebar__link--active" : ""
                    }`
                  }
                  onClick={onClose}
                >
                  <AppIcon
                    name={item.icon}
                    size={19}
                  />

                  <span>{item.label}</span>
                </NavLink>

              </li>
            ))}

          </ul>
        </nav>

        {/* Logout section - temporary functionality */}
        <button
          type="button"
          className="sidebar__logout"
          onClick={onLogout}
        >
          <AppIcon name="logout" size={19} />
          <span>Logout</span>
        </button>

      </aside>
    </>
  );
}

export default Sidebar;
