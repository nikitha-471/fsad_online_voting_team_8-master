import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiSun, HiMoon, HiLogout, HiChartBar, HiUserGroup, HiClipboardCheck } from 'react-icons/hi';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/vote', label: 'Vote', icon: <HiClipboardCheck className="w-4 h-4" />, showWhen: isAuthenticated && !isAdmin },
    { to: '/results', label: 'Results', icon: <HiChartBar className="w-4 h-4" />, showWhen: true },
    { to: '/admin', label: 'Dashboard', icon: <HiUserGroup className="w-4 h-4" />, showWhen: isAdmin },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <motion.div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)' }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              V
            </motion.div>
            <span className="text-xl font-bold hidden sm:block" style={{ color: 'var(--text-primary)' }}>
              VoteSecure
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.filter(l => l.showWhen).map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all no-underline"
                style={{
                  background: isActive(link.to) ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  color: isActive(link.to) ? 'var(--color-primary)' : 'var(--text-secondary)',
                }}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg border-none cursor-pointer"
              style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            </motion.button>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: isAdmin ? 'rgba(245, 158, 11, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                    color: isAdmin ? 'var(--color-accent)' : 'var(--color-primary)'
                  }}>
                  {user?.name} • {user?.role}
                </div>
                <motion.button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border-none cursor-pointer"
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiLogout className="w-4 h-4" />
                  Logout
                </motion.button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium no-underline" style={{ color: 'var(--text-secondary)' }}>
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm no-underline">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border-none cursor-pointer"
              style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
            >
              {isMobileMenuOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
            style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.filter(l => l.showWhen).map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium no-underline"
                  style={{
                    background: isActive(link.to) ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                    color: isActive(link.to) ? 'var(--color-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border-none cursor-pointer"
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)' }}
                >
                  <HiLogout className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm font-medium no-underline" style={{ color: 'var(--text-secondary)' }}>
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center btn-primary text-sm no-underline">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
