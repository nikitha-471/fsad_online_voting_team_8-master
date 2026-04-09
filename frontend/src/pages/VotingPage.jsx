import { useState, useEffect } from 'react';
import { candidateAPI, voteAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { HiSearch, HiCheckCircle, HiExclamation } from 'react-icons/hi';

const VotingPage = () => {
  const { user, updateUserVoteStatus } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [voting, setVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(user?.hasVoted || false);

  useEffect(() => { fetchCandidates(); }, [search]);

  const fetchCandidates = async () => {
    try {
      const res = await candidateAPI.getAll({ search: search || undefined, size: 50, sortBy: 'name', direction: 'asc' });
      setCandidates(res.data.data.content || []);
    } catch { toast.error('Failed to load candidates'); }
    finally { setLoading(false); }
  };

  const handleVote = async () => {
    if (!selectedId) return;
    setVoting(true);
    try {
      const res = await voteAPI.castVote(selectedId);
      toast.success(res.data.message || 'Vote cast successfully!');
      setHasVoted(true);
      updateUserVoteStatus();
      setShowConfirm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cast vote');
    } finally { setVoting(false); }
  };

  if (hasVoted) {
    return (
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', maxWidth: 420 }}>
          <div className="stat-icon" style={{ width: 72, height: 72, borderRadius: 20, background: 'rgba(16,185,129,0.1)', color: '#10b981', margin: '0 auto 20px', fontSize: 36 }}>
            <HiCheckCircle />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>Vote Submitted!</h1>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.6 }}>
            Thank you for participating. Your vote has been securely recorded and cannot be changed.
          </p>
          <a href="/results" className="btn btn-primary">View Results</a>
        </motion.div>
      </div>
    );
  }

  if (loading) return <div className="page-container"><LoadingSpinner text="Loading candidates..." /></div>;

  const selectedCandidate = candidates.find(c => c.id === selectedId);

  return (
    <div className="page-container">
      {/* Page header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Cast Your Vote</h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Select a candidate and confirm. You can only vote once.</p>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-body" style={{ padding: 16 }}>
          <div className="form-input-icon">
            <HiSearch className="icon-left" style={{ width: 18, height: 18 }} />
            <input className="form-input" placeholder="Search candidates by name or party..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Candidates Grid */}
      {candidates.length === 0 ? (
        <div className="card"><div className="empty-state"><div className="icon">🗳️</div><p>No candidates found</p></div></div>
      ) : (
        <div className="grid-cards">
          {candidates.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`candidate-select-card ${selectedId === c.id ? 'selected' : ''}`}
              onClick={() => setSelectedId(c.id)}
            >
              {selectedId === c.id && (
                <div style={{ position: 'absolute', top: 14, right: 14 }}>
                  <HiCheckCircle style={{ width: 24, height: 24, color: 'var(--primary-500)' }} />
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div className="avatar" style={{ background: `hsl(${(c.id * 47) % 360}, 65%, 50%)` }}>
                  {c.name?.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{c.name}</h3>
                  <span className="badge badge-primary" style={{ marginBottom: 8 }}>{c.party || 'Independent'}</span>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginTop: 8 }}>
                    {c.description || 'No description available.'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Fixed bottom bar */}
      {selectedId && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'fixed', bottom: 0, left: 'var(--sidebar-width, 0)', right: 0,
            padding: '14px 24px', background: 'var(--bg-card)', borderTop: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 20,
          }}
        >
          <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            Selected: <strong style={{ color: 'var(--primary-500)' }}>{selectedCandidate?.name}</strong>
          </span>
          <button className="btn btn-primary" onClick={() => setShowConfirm(true)}>Confirm & Vote</button>
        </motion.div>
      )}

      {/* Confirm Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={() => setShowConfirm(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="modal-content" onClick={e => e.stopPropagation()} style={{ textAlign: 'center' }}>
              <div className="modal-body" style={{ padding: 32 }}>
                <HiExclamation style={{ width: 48, height: 48, color: 'var(--warning-500)', margin: '0 auto 16px', display: 'block' }} />
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Confirm Your Vote</h2>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                  Voting for <strong style={{ color: 'var(--primary-500)' }}>{selectedCandidate?.name}</strong>. This cannot be undone.
                </p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowConfirm(false)}>Cancel</button>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleVote} disabled={voting}>
                    {voting ? 'Submitting...' : 'Cast Vote'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VotingPage;
