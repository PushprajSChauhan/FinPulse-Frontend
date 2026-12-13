import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import AppIcon from "../ui/AppIcon";
import Avatar from "../ui/Avatar";
import "./Header.css";

import useTheme from "../../hooks/useTheme";

function Header({ user = {}, onMenuToggle, onLogout }) {
  // Controls whether the profile dropdown is visible.
  const [menuOpen, setMenuOpen] = useState(false);

  // Gives us access to the user-menu DOM element.
  const userMenuRef = useRef(null);

  // Get user information with safe fallback values.
  const displayName = user.fullName?.trim() || "User";
  const email = user.email || "";
  const isAdmin = user.role === "ADMIN";

  const { theme, toggleTheme } = useTheme();

  // Close the dropdown when a click happens outside it.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close the dropdown before requesting logout.
  function handleLogout() {
    setMenuOpen(false);
    onLogout?.();
  }

  return (
    <header className="topbar">
      {/* Sidebar toggle: visible on smaller screens */}
      <button
        type="button"
        className="btn btn--icon topbar__menu"
        aria-label="Open menu"
        onClick={onMenuToggle}
      >
        <AppIcon name="menu" />
      </button>

      {/* Brand: visible on smaller screens */}
      <span className="topbar__brand">FinPulse</span>

      {/* Pushes the user menu to the right */}
      <div className="topbar__spacer" />

      <button
        type="button"
        className="topbar__theme-toggle"
        onClick={toggleTheme}
        aria-label={
          theme === "light" ? "Switch to dark theme" : "Switch to light theme"
        }
        title={
          theme === "light" ? "Switch to dark theme" : "Switch to light theme"
        }
      >
        <AppIcon name={theme === "light" ? "moon" : "sun"} size={20} />
      </button>

      {/* User profile dropdown */}
      <div className="user-menu" ref={userMenuRef}>
        <button
          type="button"
          className="user-menu__trigger"
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Avatar name={displayName} size={36} />

          <span className="user-menu__name">{displayName}</span>

          <AppIcon name="chevron" size={16} />
        </button>

        {menuOpen && (
          <div className="user-menu__dropdown" role="menu">
            <div className="user-menu__info">
              <strong>{displayName}</strong>
              <span>{email}</span>
            </div>

            {!isAdmin && (
              <Link
                to="/profile"
                role="menuitem"
                className="user-menu__item"
                onClick={() => setMenuOpen(false)}
              >
                <AppIcon name="user" size={17} />
                My Profile
              </Link>
            )}

            <button
              type="button"
              role="menuitem"
              className="user-menu__item"
              onClick={handleLogout}
            >
              <AppIcon name="logout" size={17} />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
