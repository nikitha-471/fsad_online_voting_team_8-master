import { useState, useEffect } from 'react';
import { voteAPI, analyticsAPI } from '../services/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiChartBar, HiUsers, HiClipboardCheck, HiTrendingUp } from 'react-icons/hi';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#f43f5e', '#14b8a6'];

const ResultsPage = () => {
  const [results, setResults] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeChart, setActiveChart] = useState('bar');

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [r, a] = await Promise.all([voteAPI.getResults(), analyticsAPI.getSummary()]);
      setResults(r.data.data || []);
      setAnalytics(a.data.data);
    } catch { toast.error('Failed to load results'); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="page-container"><LoadingSpinner text="Loading results..." /></div>;

  const totalVotes = results.reduce((s, c) => s + c.voteCount, 0);
  const chartData = results.map(c => ({ name: c.name, votes: c.voteCount, party: c.party || 'Ind.' }));
  const pieData = results.filter(c => c.voteCount > 0).map(c => ({ name: c.name, value: c.voteCount }));

  const stats = [
    { label: 'Total Votes', value: analytics?.totalVotes || 0, icon: <HiClipboardCheck />, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    { label: 'Candidates', value: analytics?.totalCandidates || 0, icon: <HiUsers />, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { label: 'Registered Voters', value: analytics?.totalVoters || 0, icon: <HiChartBar />, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { label: 'Turnout', value: `${analytics?.turnoutPercentage || 0}%`, icon: <HiTrendingUp />, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  ];

  return (
    <div className="page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Election Results</h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Live vote counts, analytics, and leaderboard</p>
      </div>

      {/* Stats */}
      <div className="grid-stats">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title"><HiChartBar style={{ color: 'var(--primary-500)' }} /> Vote Distribution</div>
          <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
            {['bar', 'pie'].map(t => (
              <button key={t} onClick={() => setActiveChart(t)}
                className={`btn btn-sm`}
                style={{
                  borderRadius: 0, border: 'none', textTransform: 'capitalize',
                  background: activeChart === t ? 'var(--primary-500)' : 'var(--bg-input)',
                  color: activeChart === t ? 'white' : 'var(--text-secondary)',
                }}>
                {t} Chart
              </button>
            ))}
          </div>
        </div>
        <div className="card-body" style={{ height: 380 }}>
          {chartData.length === 0 ? (
            <div className="empty-state"><p>No votes recorded yet</p></div>
          ) : activeChart === 'bar' ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 50 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" angle={-35} textAnchor="end" height={70} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 13 }} />
                <Bar dataKey="votes" radius={[6, 6, 0, 0]}>
                  {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={130} dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`} labelLine>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">🏆 Leaderboard</div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Candidate</th>
                <th>Party</th>
                <th style={{ textAlign: 'right' }}>Votes</th>
                <th style={{ textAlign: 'right' }}>Share</th>
              </tr>
            </thead>
            <tbody>
              {results.map((c, idx) => {
                const share = totalVotes > 0 ? ((c.voteCount / totalVotes) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={c.id}>
                    <td>
                      <span className="rank-badge" style={{ background: idx < 3 ? COLORS[idx] : 'var(--text-muted)' }}>{idx + 1}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div className="avatar-sm" style={{ background: `hsl(${(c.id * 47) % 360}, 65%, 50%)` }}>{c.name?.charAt(0)}</div>
                        <span style={{ fontWeight: 600 }}>{c.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-primary">{c.party || 'Independent'}</span></td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--primary-500)' }}>{c.voteCount}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                        <div className="progress-bar" style={{ width: 80 }}>
                          <div className="progress-fill" style={{ width: `${share}%`, background: COLORS[idx % COLORS.length] }} />
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', minWidth: 40, textAlign: 'right' }}>{share}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {results.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No results yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
