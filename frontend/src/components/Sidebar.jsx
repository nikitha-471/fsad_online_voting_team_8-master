import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { HiHome, HiClipboardCheck, HiChartBar, HiUserGroup, HiLogout, HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi';

const Sidebar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { to: '/', label: 'Home', icon: <HiHome className="w-5 h-5" />, show: true },
    { to: '/vote', label: 'Cast Vote', icon: <HiClipboardCheck className="w-5 h-5" />, show: isAuthenticated && !isAdmin },
    { to: '/results', label: 'Results', icon: <HiChartBar className="w-5 h-5" />, show: true },
    { to: '/admin', label: 'Dashboard', icon: <HiUserGroup className="w-5 h-5" />, show: isAdmin },
  ];

  // Don't show sidebar on auth pages
  if (['/login', '/register'].includes(location.pathname)) return null;

  return (
    <>
      {/* Mobile hamburger button */}
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}
        style={{ position: 'fixed', top: 14, left: 12, zIndex: 45, display: 'none' }}
        id="hamburger-btn">
        {isOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={() => setIsOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">V</div>
          <span className="sidebar-title">VoteSecure</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <span className="sidebar-label">Menu</span>
          {navItems.filter(n => n.show).map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`sidebar-link ${isActive(item.to) ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}

          {!isAuthenticated && (
            <>
              <span className="sidebar-label">Account</span>
              <Link to="/login" className={`sidebar-link ${isActive('/login') ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}>
                <HiClipboardCheck className="w-5 h-5" />
                Sign In
              </Link>
              <Link to="/register" className={`sidebar-link ${isActive('/register') ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}>
                <HiUserGroup className="w-5 h-5" />
                Sign Up
              </Link>
            </>
          )}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <button onClick={toggleTheme} className="sidebar-link" style={{ marginBottom: 4 }}>
            {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>

          {isAuthenticated && (
            <>
              <div style={{ padding: '8px 12px', marginBottom: 4 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user?.email}</div>
              </div>
              <button onClick={handleLogout} className="sidebar-link" style={{ color: 'var(--danger-500)' }}>
                <HiLogout className="w-5 h-5" />
                Sign Out
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Mobile CSS override */}
      <style>{`
        @media (max-width: 1024px) {
          #hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
