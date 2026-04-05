import React from "react";
import "./UI.css";

/* ─── CARD ─── */
export function Card({ children, className = "", style }) {
  return (
    <div className={`card ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ─── BUTTON ─── */
export function Button({ children, variant = "secondary", size = "", onClick, disabled, className = "" }) {
  return (
    <button
      className={`btn btn--${variant}${size ? ` btn--${size}` : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

/* ─── EMPTY STATE ─── */
export function EmptyState({ icon = "◎", title = "No data found", desc = "" }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <div className="empty-state__title">{title}</div>
      {desc && <div className="empty-state__desc">{desc}</div>}
    </div>
  );
}

/* ─── PROGRESS BAR ─── */
export function ProgressBar({ value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

/* ─── MODAL ─── */
export function Modal({ title, children, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal animate-scale" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}