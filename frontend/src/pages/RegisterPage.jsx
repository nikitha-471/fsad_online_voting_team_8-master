import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiUser, HiMail, HiLockClosed, HiEye, HiEyeOff } from 'react-icons/hi';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const err = {};
    if (!form.name || form.name.length < 2) err.name = 'Name must be at least 2 characters';
    if (!form.email) err.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email format';
    if (!form.password) err.password = 'Password is required';
    else if (form.password.length < 6) err.password = 'Minimum 6 characters';
    if (form.password !== form.confirmPassword) err.confirmPassword = 'Passwords do not match';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      toast.success('Account created successfully!');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', icon: <HiUser style={{ width: 18, height: 18 }} />, placeholder: 'John Doe' },
    { name: 'email', label: 'Email Address', type: 'email', icon: <HiMail style={{ width: 18, height: 18 }} />, placeholder: 'you@example.com' },
    { name: 'password', label: 'Password', type: showPass ? 'text' : 'password', icon: <HiLockClosed style={{ width: 18, height: 18 }} />, placeholder: '••••••••', hasToggle: true },
    { name: 'confirmPassword', label: 'Confirm Password', type: showPass ? 'text' : 'password', icon: <HiLockClosed style={{ width: 18, height: 18 }} />, placeholder: '••••••••' },
  ];

  return (
    <div className="auth-page">
      <div className="auth-left">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} style={{ maxWidth: 420, color: 'white' }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>✨</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, lineHeight: 1.2 }}>Join the Future of Voting</h1>
          <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7 }}>
            Create your account and participate in secure, transparent elections. Your voice matters.
          </p>
        </motion.div>
      </div>

      <div className="auth-right">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-form-container">
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Create account</h2>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Register to start voting</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {fields.map(field => (
              <div className="form-group" key={field.name}>
                <label className="form-label">{field.label}</label>
                <div className="form-input-icon" style={{ position: 'relative' }}>
                  <span className="icon-left">{field.icon}</span>
                  <input
                    type={field.type}
                    className="form-input"
                    style={{ paddingLeft: 42, paddingRight: field.hasToggle ? 42 : 14 }}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  />
                  {field.hasToggle && (
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0 }}>
                      {showPass ? <HiEyeOff style={{ width: 18, height: 18 }} /> : <HiEye style={{ width: 18, height: 18 }} />}
                    </button>
                  )}
                </div>
                {errors[field.name] && <span className="form-error">{errors[field.name]}</span>}
              </div>
            ))}

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', height: 44, marginTop: 4 }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary-500)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
