import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiShieldCheck, HiClipboardCheck, HiChartBar, HiLightningBolt } from 'react-icons/hi';

const HomePage = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const features = [
    { icon: <HiShieldCheck />, title: 'Secure Voting', desc: 'JWT auth with BCrypt hashing ensures only authorized users can vote.', color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    { icon: <HiClipboardCheck />, title: 'One Vote Rule', desc: 'Database-level constraints guarantee one vote per user, no exceptions.', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { icon: <HiChartBar />, title: 'Live Analytics', desc: 'Real-time charts and leaderboards powered by Recharts.', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { icon: <HiLightningBolt />, title: 'Blazing Fast', desc: 'Optimized queries with pagination, indexing, and lazy loading.', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  ];

  return (
    <div className="page-container" style={{ maxWidth: 960, paddingTop: 40, paddingBottom: 60 }}>
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🗳️</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12, lineHeight: 1.2 }}>
          Secure Online <span className="text-gradient">Voting System</span>
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto', lineHeight: 1.7 }}>
          A production-grade platform for conducting fair, transparent, and secure elections with real-time analytics.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
          <Link to={isAuthenticated ? (isAdmin ? '/admin' : '/vote') : '/register'} className="btn btn-primary" style={{ padding: '12px 28px', fontSize: 15 }}>
            {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
          </Link>
          <Link to="/results" className="btn btn-secondary" style={{ padding: '12px 28px', fontSize: 15 }}>
            View Results
          </Link>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="card card-hover"
            style={{ padding: 24 }}
          >
            <div className="stat-icon" style={{ background: f.bg, color: f.color, marginBottom: 16, width: 44, height: 44, fontSize: 20 }}>
              {f.icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{f.title}</h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
