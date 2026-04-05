import React from "react";
import { useApp } from "../../context/AppContext";
import "./Sidebar.css";

const NAV_ITEMS = [
  { id: "overview",     icon: "◈", label: "Overview"     },
  { id: "transactions", icon: "↕", label: "Transactions" },
  { id: "insights",     icon: "◎", label: "Insights"     },
];

export default function Sidebar({ open, onClose }) {
  const { activeTab, setActiveTab, transactions } = useApp();
  const expenseCount = transactions.filter((t) => t.type === "expense").length;

  const handleNav = (id) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      <div className={`sidebar-overlay${open ? " open" : ""}`} onClick={onClose} />
      <nav className={`sidebar${open ? " open" : ""}`}>
        <div className="sidebar__section-label">Navigation</div>
        {NAV_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`nav-item${activeTab === item.id ? " active" : ""}`}
            onClick={() => handleNav(item.id)}
          >
            <span className="nav-item__icon">{item.icon}</span>
            <span className="nav-item__label">{item.label}</span>
            {item.id === "transactions" && (
              <span className="nav-item__badge">{expenseCount}</span>
            )}
          </div>
        ))}
      </nav>
    </>
  );
}