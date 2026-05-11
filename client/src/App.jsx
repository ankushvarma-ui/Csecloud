import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Sidebar from './components/layout/Sidebar';
import Topbar  from './components/layout/Topbar';

// Pages
import Landing      from './pages/Landing';
import Login        from './pages/Login';
import Register     from './pages/Register';
import Dashboard    from './pages/Dashboard';
import VMs          from './pages/VMs';
import Deployments  from './pages/Deployments';
import Monitoring   from './pages/Monitoring';
import Billing      from './pages/Billing';
import Support      from './pages/Support';
import Settings     from './pages/Settings';
import { Storage, Backup, SaasApps } from './pages/OtherPages';

/* Dashboard layout wrapper — sidebar + topbar + content */
const DashLayout = () => (
  <div className="app-layout">
    <Sidebar />
    <Topbar />
    <main className="main-content">
      <Outlet />
    </main>
  </div>
);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <ToastProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/"         element={<Landing />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected dashboard routes */}
          <Route element={<ProtectedRoute><DashLayout /></ProtectedRoute>}>
            <Route path="/dashboard"    element={<Dashboard />} />
            <Route path="/vms"          element={<VMs />} />
            <Route path="/storage"      element={<Storage />} />
            <Route path="/deployments"  element={<Deployments />} />
            <Route path="/saas"         element={<SaasApps />} />
            <Route path="/monitoring"   element={<Monitoring />} />
            <Route path="/backup"       element={<Backup />} />
            <Route path="/billing"      element={<Billing />} />
            <Route path="/support"      element={<Support />} />
            <Route path="/settings"     element={<Settings />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
