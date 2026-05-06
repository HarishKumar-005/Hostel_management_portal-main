import { useState, useEffect } from 'react';
import { createComplaint, fetchStudents } from '../api';

/**
 * ComplaintForm Component
 * Add new complaint with student dropdown
 */
export default function ComplaintForm({ onComplaintAdded }) {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [issue, setIssue] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    try {
      setLoadingStudents(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      console.error('Failed to load students:', err);
    } finally {
      setLoadingStudents(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (!studentId) {
      setError('Please select a student');
      return;
    }
    if (!issue.trim()) {
      setError('Issue description is required');
      return;
    }

    try {
      setLoading(true);
      await createComplaint({
        student_id: studentId,
        issue: issue.trim(),
      });
      // Reset form
      setStudentId('');
      setIssue('');
      // Notify parent
      if (onComplaintAdded) onComplaintAdded();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card fade-in-up" id="complaint-form-card">
      <div className="card-header">
        <h2>📝 File Complaint</h2>
      </div>

      <form onSubmit={handleSubmit} id="add-complaint-form">
        <div className="form-group">
          <label className="form-label" htmlFor="input-student">Student</label>
          {loadingStudents ? (
            <div className="loading-container" style={{ padding: '0.5rem' }}>
              <div className="loading-spinner" style={{ width: 16, height: 16 }}></div>
              <span style={{ fontSize: '0.8rem' }}>Loading students...</span>
            </div>
          ) : (
            <select
              id="input-student"
              className="form-select"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              disabled={loading}
            >
              <option value="">Select a student...</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="input-issue">Issue Description</label>
          <textarea
            id="input-issue"
            className="form-textarea"
            placeholder="Describe the issue in detail..."
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            disabled={loading}
            rows={3}
          />
        </div>

        {error && (
          <div style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.2)',
            color: 'var(--accent-rose-light)',
            fontSize: '0.85rem',
            marginBottom: '1rem',
          }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading || loadingStudents}
          id="btn-add-complaint"
        >
          {loading ? (
            <>
              <div className="loading-spinner" style={{ width: 16, height: 16 }}></div>
              Submitting...
            </>
          ) : (
            '📝 Submit Complaint'
          )}
        </button>
      </form>
    </div>
  );
}
