import React, { useState, useEffect } from 'react';
import './UI.css';

/* ── Button ── */
export const Button = ({ children, onClick, variant = 'primary', size = 'md', disabled, type = 'button', style }) => (
  <button
    type={type}
    className={`btn btn-${variant} btn-${size}`}
    onClick={onClick}
    disabled={disabled}
    style={style}
  >
    {children}
  </button>
);

/* ── Input ── */
export const Input = ({ label, error, ...props }) => (
  <div className="field">
    {label && <label className="field-label">{label}</label>}
    <input className={`field-input ${error ? 'field-error' : ''}`} {...props} />
    {error && <span className="field-err-msg">{error}</span>}
  </div>
);

/* ── Select ── */
export const Select = ({ label, children, error, ...props }) => (
  <div className="field">
    {label && <label className="field-label">{label}</label>}
    <select className="field-input" {...props}>{children}</select>
    {error && <span className="field-err-msg">{error}</span>}
  </div>
);

/* ── Textarea ── */
export const Textarea = ({ label, ...props }) => (
  <div className="field">
    {label && <label className="field-label">{label}</label>}
    <textarea className="field-input" {...props} />
  </div>
);

/* ── Card ── */
export const Card = ({ children, accent, style, className = '' }) => (
  <div className={`card ${className}`} style={style}>
    {accent && <div className="card-accent" style={{ background: accent }} />}
    {children}
  </div>
);

/* ── MetricCard ── */
export const MetricCard = ({ label, value, sub, up = true, accent = 'var(--sky)' }) => (
  <Card accent={accent} className="metric-card">
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    {sub && <div className="metric-sub" style={{ color: up ? 'var(--teal)' : 'var(--rose)' }}>
      {up ? '↑' : '↓'} {sub}
    </div>}
  </Card>
);

/* ── Badge / Pill ── */
export const Badge = ({ label, color = 'var(--teal)' }) => (
  <span className="badge" style={{ background: color + '22', color, border: `1px solid ${color}44` }}>
    {label}
  </span>
);

/* ── ProgressBar ── */
export const ProgressBar = ({ pct, color = 'var(--sky)', height = 5 }) => (
  <div className="progress-bg" style={{ height }}>
    <div className="progress-fill" style={{ width: `${Math.min(pct, 100)}%`, background: color, height }} />
  </div>
);

/* ── Ring Meter ── */
export const Ring = ({ pct, color = 'var(--sky)', label }) => {
  const deg = Math.round(pct * 3.6);
  return (
    <div className="ring-wrap">
      <div className="ring" style={{ background: `conic-gradient(${color} ${deg}deg, rgba(255,255,255,.05) 0)` }}>
        <div className="ring-inner">{pct}%</div>
      </div>
      {label && <div className="ring-label">{label}</div>}
    </div>
  );
};

/* ── Modal ── */
export const Modal = ({ open, onClose, title, children, width = 480 }) => {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="modal-box" style={{ maxWidth: width }}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

/* ── Section Header ── */
export const SectionHeader = ({ title, sub, action }) => (
  <div className="section-header">
    <div>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

/* ── Table ── */
export const Table = ({ cols, children }) => (
  <div className="table-wrap">
    <table className="data-table">
      <thead>
        <tr>{cols.map((c) => <th key={c}>{c}</th>)}</tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

/* ── Spinner ── */
export const Spinner = ({ size = 24 }) => (
  <div style={{ width: size, height: size, border: '2px solid var(--border2)', borderTopColor: 'var(--sky)', borderRadius: '50%', animation: 'spin .7s linear infinite', flexShrink: 0 }} />
);

/* ── Empty State ── */
export const Empty = ({ icon, text }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <div className="empty-text">{text}</div>
  </div>
);
