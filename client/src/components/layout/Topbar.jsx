import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Topbar.css';

const TITLES = {
  '/dashboard':    'Dashboard',
  '/vms':          'Virtual Machines',
  '/storage':      'Storage',
  '/deployments':  'Deployments',
  '/saas':         'SaaS Apps',
  '/monitoring':   'Monitoring',
  '/backup':       'Backup & Recovery',
  '/billing':      'Billing',
  '/support':      'Support',
  '/settings':     'Settings',
};

const Topbar = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const title = TITLES[pathname] || 'Dashboard';

  return (
    <header className="topbar">
      <div className="topbar-title">{title}</div>
      <div className="topbar-right">
        <button className="notif-btn" onClick={() => navigate('/support')}>
          🔔
          <span className="notif-dot" />
        </button>
        <div className="user-chip">
          <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
          <span className="user-name">{user?.name?.split(' ')[0]}</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
