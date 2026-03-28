// src/components/Sidebar.jsx
import React from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard',    icon: '⊞' },
  { id: 'study',     label: 'Study Planner', icon: '📚' },
  { id: 'finance',   label: 'Money Planner', icon: '💰' },
  { id: 'goal',      label: 'Goal Planner',  icon: '🎯' },
  { id: 'chat',      label: 'AI Assistant',  icon: '🤖' },
];

const Sidebar = ({ page, setPage }) => (
  <aside className="sidebar">
    {/* Logo */}
    <div className="logo">
      <div className="logo-icon">📊</div>
      <div>
        <div className="logo-text">FinEdu AI</div>
        <div className="logo-sub">Student Life Planner</div>
      </div>
    </div>

    {/* Nav */}
    <div className="nav-section">Main Menu</div>
    {navItems.map((n) => (
      <div
        key={n.id}
        className={`nav-item ${page === n.id ? 'active' : ''}`}
        onClick={() => setPage(n.id)}
      >
        <span className="nav-icon">{n.icon}</span>
        {n.label}
      </div>
    ))}

    {/* Footer */}
    <div className="sidebar-footer">
      <div className="nav-item">
        <span className="nav-icon">⚙️</span> Settings
      </div>
      <div style={{ padding: '12px 8px 0', fontSize: 11, color: 'var(--text3)', lineHeight: 1.5 }}>
        FinEdu AI v1.0<br />Built for Indian Students 🇮🇳
      </div>
    </div>
  </aside>
);

export default Sidebar;
