import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import RoomList from './components/RoomList';
import RoomForm from './components/RoomForm';
import ComplaintList from './components/ComplaintList';
import ComplaintForm from './components/ComplaintForm';

/**
 * Toast notification component
 */
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${type}`} id="toast-notification">
      {type === 'success' ? '✅' : '❌'} {message}
    </div>
  );
}

/**
 * Main Application Component
 */
function App() {
  const [activeTab, setActiveTab] = useState('rooms');
  const [roomRefresh, setRoomRefresh] = useState(0);
  const [complaintRefresh, setComplaintRefresh] = useState(0);
  const [toast, setToast] = useState(null);

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }

  function handleRoomAdded() {
    setRoomRefresh((prev) => prev + 1);
    showToast('Room added successfully!');
  }

  function handleComplaintAdded() {
    setComplaintRefresh((prev) => prev + 1);
    showToast('Complaint filed successfully!');
  }

  return (
    <div id="app">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="app-container">
        {activeTab === 'rooms' && (
          <div key="rooms-view">
            <div className="page-header">
              <h1>🏠 Room Management</h1>
              <p>View and manage hostel rooms, track occupancy, and add new rooms.</p>
            </div>
            <div className="content-grid">
              <RoomList refreshTrigger={roomRefresh} />
              <RoomForm onRoomAdded={handleRoomAdded} />
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div key="complaints-view">
            <div className="page-header">
              <h1>📋 Complaint Management</h1>
              <p>Track and manage student complaints and their resolution status.</p>
            </div>
            <div className="content-grid">
              <ComplaintList refreshTrigger={complaintRefresh} />
              <ComplaintForm onComplaintAdded={handleComplaintAdded} />
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
