import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiMail, HiLockClosed, HiEye, HiEyeOff } from 'react-icons/hi';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const err = {};
    if (!form.email) err.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email format';
    if (!form.password) err.password = 'Password is required';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await login(form);
      toast.success('Welcome back!');
      navigate(res.data?.role === 'ADMIN' ? '/admin' : '/vote');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 420, color: 'white' }}
        >
          <div style={{ fontSize: 48, marginBottom: 20 }}>🗳️</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, lineHeight: 1.2 }}>
            Secure Online Voting Platform
          </h1>
          <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7 }}>
            Cast your vote securely with military-grade encryption. Every vote counts, every vote is protected.
          </p>
          <div style={{ marginTop: 32, display: 'flex', gap: 24 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800 }}>100%</div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>Secure</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800 }}>Real-time</div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>Results</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800 }}>1 Vote</div>
              <div style={{ fontSize: 13, opacity: 0.8 }}>Per User</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Form */}
      <div className="auth-right">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="auth-form-container"
        >
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <div className="sidebar-logo" style={{ width: 40, height: 40, fontSize: 18 }}>V</div>
              <span style={{ fontWeight: 700, fontSize: 20, color: 'var(--text-primary)' }}>VoteSecure</span>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Welcome back</h2>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="form-input-icon">
                <HiMail className="icon-left" style={{ width: 18, height: 18 }} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-icon" style={{ position: 'relative' }}>
                <HiLockClosed className="icon-left" style={{ width: 18, height: 18 }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input"
                  style={{ paddingLeft: 42, paddingRight: 42 }}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0 }}>
                  {showPass ? <HiEyeOff style={{ width: 18, height: 18 }} /> : <HiEye style={{ width: 18, height: 18 }} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', height: 44, marginTop: 4 }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--primary-500)', fontWeight: 600 }}>Create account</Link>
          </p>

          {/* <div style={{ marginTop: 24, padding: 16, background: 'var(--bg-input)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>Demo Credentials</p>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              <div><strong>Admin:</strong> admin@gmail.com / admin123</div>
              <div><strong>Voter:</strong> user1@gmail.com / password123</div>
            </div>
          </div> */}
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
