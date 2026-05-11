import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const NAV = [
  { section: 'Overview',  items: [{ to: '/dashboard',    icon: '📊', label: 'Dashboard' }] },
  { section: 'Services',  items: [
    { to: '/vms',        icon: '🖥️', label: 'Virtual Machines' },
    { to: '/storage',    icon: '💾', label: 'Storage' },
    { to: '/deployments',icon: '⚙️', label: 'Deployments' },
    { to: '/saas',       icon: '☁️', label: 'SaaS Apps' },
  ]},
  { section: 'Manage',    items: [
    { to: '/monitoring', icon: '📡', label: 'Monitoring' },
    { to: '/backup',     icon: '🔄', label: 'Backup & Recovery' },
    { to: '/billing',    icon: '💳', label: 'Billing' },
    { to: '/support',    icon: '🎫', label: 'Support' },
  ]},
  { section: 'Account',   items: [{ to: '/settings', icon: '⚙️', label: 'Settings' }] },
];

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        CSC<span className="logo-dot">.</span>cloud
      </div>
      <nav className="sidebar-nav">
        {NAV.map(({ section, items }) => (
          <div key={section} className="nav-section">
            <div className="nav-section-label">{section}</div>
            {items.map(({ to, icon, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
                <span className="nav-icon">{icon}</span>
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="nav-item logout-btn" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
