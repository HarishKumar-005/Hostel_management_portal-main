import { useState } from 'react';
import { createRoom } from '../api';

/**
 * RoomForm Component
 * Add new room form with validation
 */
export default function RoomForm({ onRoomAdded }) {
  const [roomNo, setRoomNo] = useState('');
  const [capacity, setCapacity] = useState('');
  const [occupied, setOccupied] = useState('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (!roomNo.trim()) {
      setError('Room number is required');
      return;
    }
    const cap = parseInt(capacity, 10);
    if (isNaN(cap) || cap <= 0) {
      setError('Capacity must be a positive number');
      return;
    }
    const occ = parseInt(occupied, 10);
    if (isNaN(occ) || occ < 0) {
      setError('Occupied must be 0 or more');
      return;
    }
    if (occ > cap) {
      setError('Occupied cannot exceed capacity');
      return;
    }

    try {
      setLoading(true);
      await createRoom({
        room_no: roomNo.trim(),
        capacity: cap,
        occupied: occ,
      });
      // Reset form
      setRoomNo('');
      setCapacity('');
      setOccupied('0');
      // Notify parent
      if (onRoomAdded) onRoomAdded();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card fade-in-up" id="room-form-card">
      <div className="card-header">
        <h2>➕ Add New Room</h2>
      </div>

      <form onSubmit={handleSubmit} id="add-room-form">
        <div className="form-group">
          <label className="form-label" htmlFor="input-room-no">Room Number</label>
          <input
            type="text"
            id="input-room-no"
            className="form-input"
            placeholder="e.g. 301"
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="input-capacity">Capacity</label>
            <input
              type="number"
              id="input-capacity"
              className="form-input"
              placeholder="e.g. 4"
              min="1"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="input-occupied">Occupied</label>
            <input
              type="number"
              id="input-occupied"
              className="form-input"
              placeholder="0"
              min="0"
              value={occupied}
              onChange={(e) => setOccupied(e.target.value)}
              disabled={loading}
            />
          </div>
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
          disabled={loading}
          id="btn-add-room"
        >
          {loading ? (
            <>
              <div className="loading-spinner" style={{ width: 16, height: 16 }}></div>
              Adding...
            </>
          ) : (
            '🏠 Add Room'
          )}
        </button>
      </form>
    </div>
  );
}
