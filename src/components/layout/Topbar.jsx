import React from "react";
import { useApp } from "../../context/AppContext";
import { ROLES } from "../../data/mockData";
import "./Topbar.css";

export default function Topbar({ onMenuToggle }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  return (
    <header className="topbar">
      <div className="topbar__brand">
        fin<span>track</span>
      </div>

      <div className="topbar__right">
        <span className={`role-badge role-badge--${role}`}>
          <span className="role-badge__dot" />
          {role}
        </span>

        <select
          className="role-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          aria-label="Switch role"
        >
          <option value={ROLES.ADMIN}>Admin</option>
          <option value={ROLES.VIEWER}>Viewer</option>
        </select>

        <button
          className="theme-btn"
          onClick={() => setDarkMode((d) => !d)}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀" : "☾"}
        </button>

        <button
          className="menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}