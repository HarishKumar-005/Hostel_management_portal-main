import { useState, useEffect } from 'react';
import { fetchComplaints } from '../api';

/**
 * ComplaintList Component
 * Displays all complaints with status badges
 */
export default function ComplaintList({ refreshTrigger }) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadComplaints();
  }, [refreshTrigger]);

  async function loadComplaints() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchComplaints();
      setComplaints(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Stats
  const totalComplaints = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'pending').length;
  const resolvedCount = complaints.filter(c => c.status === 'resolved').length;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <span>Loading complaints...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⚠️</div>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadComplaints} style={{ marginTop: '1rem' }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Stats Bar */}
      <div className="stats-bar" id="complaints-stats">
        <div className="stat-card fade-in-up stagger-1">
          <div className="stat-icon blue">📋</div>
          <div className="stat-content">
            <div className="stat-value">{totalComplaints}</div>
            <div className="stat-label">Total Complaints</div>
          </div>
        </div>
        <div className="stat-card fade-in-up stagger-2">
          <div className="stat-icon amber">⏳</div>
          <div className="stat-content">
            <div className="stat-value">{pendingCount}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
        <div className="stat-card fade-in-up stagger-3">
          <div className="stat-icon emerald">✅</div>
          <div className="stat-content">
            <div className="stat-value">{resolvedCount}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      {complaints.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p>No complaints found.</p>
        </div>
      ) : (
        <div className="complaints-list" id="complaints-list">
          {complaints.map((complaint, index) => (
            <div
              key={complaint.id}
              className={`complaint-item fade-in-up stagger-${(index % 8) + 1}`}
              id={`complaint-${complaint.id}`}
            >
              <div className="complaint-info">
                <div className="complaint-issue">{complaint.issue}</div>
                <div className="complaint-student">
                  👤 {complaint.student_name || 'Unknown Student'}
                </div>
              </div>
              <span className={`status-badge ${complaint.status}`}>
                {complaint.status === 'pending' ? '⏳' : '✅'} {complaint.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
