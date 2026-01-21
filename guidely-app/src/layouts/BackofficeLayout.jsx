import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Briefcase, 
  Settings, 
  LogOut,
  Menu,
  X,
  DollarSign,
  Package
} from 'lucide-react';
import './BackofficeLayout.css';

const BackofficeLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/backoffice/dashboard' },
    { icon: Users, label: 'Guide Turistiche', path: '/backoffice/guides' },
    { icon: Calendar, label: 'Prenotazioni', path: '/backoffice/bookings' },
    { icon: Package, label: 'Servizi', path: '/backoffice/services' },
    { icon: Briefcase, label: 'Agenzie', path: '/backoffice/agencies' },
    { icon: DollarSign, label: 'Compensi', path: '/backoffice/payments' },
    { icon: Settings, label: 'Impostazioni', path: '/backoffice/settings' },
  ];

  const handleLogout = () => {
    // Logica di logout
    navigate('/backoffice/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="backoffice-layout">
      {/* Sidebar */}
      <aside className={`backoffice-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-title">Guidely Admin</h1>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={20} />
            {sidebarOpen && <span>Esci</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="backoffice-main">
        {/* Header */}
        <header className="backoffice-header">
          <div className="header-left">
            {!sidebarOpen && (
              <button 
                className="mobile-menu-btn"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={24} />
              </button>
            )}
            <h2 className="page-title">
              {menuItems.find(item => isActive(item.path))?.label || 'Backoffice'}
            </h2>
          </div>
          <div className="header-right">
            <div className="user-info">
              <span className="user-name">Admin User</span>
              <div className="user-avatar">A</div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="backoffice-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BackofficeLayout;
