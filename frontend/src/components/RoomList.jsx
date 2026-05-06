import { useState, useEffect } from 'react';
import { fetchRooms } from '../api';

/**
 * RoomList Component
 * Displays all rooms as premium styled cards with occupancy indicators
 */
export default function RoomList({ refreshTrigger }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRooms();
  }, [refreshTrigger]);

  async function loadRooms() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchRooms();
      setRooms(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function getOccupancyStatus(occupied, capacity) {
    const ratio = occupied / capacity;
    if (ratio >= 1) return 'full';
    if (ratio >= 0.5) return 'partial';
    return 'available';
  }

  function getOccupancyLabel(status) {
    switch (status) {
      case 'full': return 'Full';
      case 'partial': return 'Partial';
      default: return 'Available';
    }
  }

  function getOccupancyFillClass(occupied, capacity) {
    const ratio = occupied / capacity;
    if (ratio >= 0.8) return 'high';
    if (ratio >= 0.4) return 'medium';
    return 'low';
  }

  // Compute stats
  const totalRooms = rooms.length;
  const totalCapacity = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const totalOccupied = rooms.reduce((sum, r) => sum + r.occupied, 0);
  const availableRooms = rooms.filter(r => r.occupied < r.capacity).length;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <span>Loading rooms...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⚠️</div>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadRooms} style={{ marginTop: '1rem' }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Stats Bar */}
      <div className="stats-bar" id="rooms-stats">
        <div className="stat-card fade-in-up stagger-1">
          <div className="stat-icon blue">🏠</div>
          <div className="stat-content">
            <div className="stat-value">{totalRooms}</div>
            <div className="stat-label">Total Rooms</div>
          </div>
        </div>
        <div className="stat-card fade-in-up stagger-2">
          <div className="stat-icon emerald">✅</div>
          <div className="stat-content">
            <div className="stat-value">{availableRooms}</div>
            <div className="stat-label">Available</div>
          </div>
        </div>
        <div className="stat-card fade-in-up stagger-3">
          <div className="stat-icon amber">👥</div>
          <div className="stat-content">
            <div className="stat-value">{totalOccupied}</div>
            <div className="stat-label">Occupied Beds</div>
          </div>
        </div>
        <div className="stat-card fade-in-up stagger-4">
          <div className="stat-icon rose">🛏️</div>
          <div className="stat-content">
            <div className="stat-value">{totalCapacity}</div>
            <div className="stat-label">Total Capacity</div>
          </div>
        </div>
      </div>

      {/* Room Cards */}
      {rooms.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏠</div>
          <p>No rooms found. Add your first room!</p>
        </div>
      ) : (
        <div className="rooms-grid" id="rooms-grid">
          {rooms.map((room, index) => {
            const status = getOccupancyStatus(room.occupied, room.capacity);
            const fillClass = getOccupancyFillClass(room.occupied, room.capacity);
            const fillPercent = Math.min((room.occupied / room.capacity) * 100, 100);

            return (
              <div
                key={room.id}
                className={`room-card fade-in-up stagger-${(index % 8) + 1}`}
                id={`room-${room.room_no}`}
              >
                <div className="room-card-header">
                  <div className="room-number">
                    <div className="room-icon">🚪</div>
                    Room {room.room_no}
                  </div>
                  <span className={`room-status ${status}`}>
                    {getOccupancyLabel(status)}
                  </span>
                </div>

                <div className="room-stats">
                  <div className="room-stat">
                    <span className="room-stat-label">Capacity</span>
                    <span className="room-stat-value">{room.capacity}</span>
                  </div>
                  <div className="room-stat">
                    <span className="room-stat-label">Occupied</span>
                    <span className="room-stat-value">{room.occupied}</span>
                  </div>
                  <div className="room-stat">
                    <span className="room-stat-label">Available</span>
                    <span className="room-stat-value">{room.capacity - room.occupied}</span>
                  </div>
                </div>

                <div className="occupancy-bar">
                  <div
                    className={`occupancy-fill ${fillClass}`}
                    style={{ width: `${fillPercent}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
