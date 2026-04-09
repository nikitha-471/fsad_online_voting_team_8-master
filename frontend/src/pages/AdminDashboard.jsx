import { useState, useEffect } from 'react';
import { candidateAPI, analyticsAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { HiPlus, HiPencil, HiTrash, HiX, HiChartBar, HiUsers, HiClipboardCheck, HiTrendingUp, HiSearch } from 'react-icons/hi';

const AdminDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', party: '', description: '', imageUrl: '' });
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [c, a] = await Promise.all([candidateAPI.getAll({ size: 100, sortBy: 'name', direction: 'asc' }), analyticsAPI.getSummary()]);
      setCandidates(c.data.data.content || []);
      setAnalytics(a.data.data);
    } catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditId(null); setForm({ name: '', party: '', description: '', imageUrl: '' }); setShowModal(true); };
  const openEdit = (c) => { setEditId(c.id); setForm({ name: c.name, party: c.party || '', description: c.description || '', imageUrl: c.imageUrl || '' }); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Name is required');
    setSaving(true);
    try {
      if (editId) { await candidateAPI.update(editId, form); toast.success('Updated!'); }
      else { await candidateAPI.create(form); toast.success('Created!'); }
      setShowModal(false);
      fetchAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try { await candidateAPI.delete(id); toast.success('Deleted'); setDeleteConfirm(null); fetchAll(); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const filtered = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.party && c.party.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) return <div className="page-container"><LoadingSpinner text="Loading dashboard..." /></div>;

  const stats = [
    { label: 'Total Votes', value: analytics?.totalVotes || 0, icon: <HiClipboardCheck />, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    { label: 'Candidates', value: analytics?.totalCandidates || 0, icon: <HiUsers />, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    { label: 'Voters', value: analytics?.totalVoters || 0, icon: <HiChartBar />, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { label: 'Turnout', value: `${analytics?.turnoutPercentage || 0}%`, icon: <HiTrendingUp />, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Admin Dashboard</h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Manage candidates, monitor votes, and view analytics</p>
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

      {/* Candidates Table Card */}
      <div className="card">
        <div className="card-header">
          <div className="card-title"><HiUsers style={{ color: 'var(--primary-500)' }} /> Manage Candidates</div>
          <button className="btn btn-primary btn-sm" onClick={openCreate}><HiPlus /> Add Candidate</button>
        </div>
        <div className="card-body" style={{ paddingTop: 0, paddingBottom: 0 }}>
          {/* Search */}
          <div style={{ padding: '16px 0' }}>
            <div className="form-input-icon">
              <HiSearch className="icon-left" style={{ width: 18, height: 18 }} />
              <input className="form-input" placeholder="Search candidates..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <div className="empty-state"><div className="icon">📋</div><p>No candidates found</p></div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Candidate</th>
                    <th>Party</th>
                    <th style={{ textAlign: 'center' }}>Votes</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c, idx) => (
                    <tr key={c.id}>
                      <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{idx + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div className="avatar-sm" style={{ background: `hsl(${(c.id * 47) % 360}, 65%, 50%)` }}>{c.name?.charAt(0)}</div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                            {c.description && <div style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.description}</div>}
                          </div>
                        </div>
                      </td>
                      <td><span className="badge badge-primary">{c.party || 'Independent'}</span></td>
                      <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--primary-500)' }}>{c.voteCount}</td>
                      <td>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button className="btn btn-icon btn-secondary" onClick={() => openEdit(c)} title="Edit"><HiPencil style={{ width: 16, height: 16 }} /></button>
                          <button className="btn btn-icon" onClick={() => setDeleteConfirm(c.id)} title="Delete"
                            style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger-500)', border: 'none' }}>
                            <HiTrash style={{ width: 16, height: 16 }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {editId ? 'Edit Candidate' : 'Add New Candidate'}
                </h3>
                <button className="btn btn-icon btn-secondary" onClick={() => setShowModal(false)}><HiX style={{ width: 16, height: 16 }} /></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input className="form-input" placeholder="Candidate name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Party</label>
                    <input className="form-input" placeholder="Party name" value={form.party} onChange={e => setForm({ ...form, party: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea className="form-input" rows={3} placeholder="Brief description" value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Image URL</label>
                    <input className="form-input" placeholder="https://..." value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Create'}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 380 }}>
              <div className="modal-body" style={{ textAlign: 'center', padding: 32 }}>
                <HiTrash style={{ width: 40, height: 40, color: 'var(--danger-500)', margin: '0 auto 16px', display: 'block' }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Delete Candidate?</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>This action cannot be undone.</p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setDeleteConfirm(null)}>Cancel</button>
                  <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => handleDelete(deleteConfirm)}>Delete</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
