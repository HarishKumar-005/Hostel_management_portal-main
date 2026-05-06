/**
 * Navbar Component
 * Top navigation bar with brand and tab switching
 */
export default function Navbar({ activeTab, onTabChange }) {
  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-logo">H</div>
          <span className="navbar-title">Hostel Management Portal</span>
        </div>

        <div className="navbar-tabs" id="nav-tabs">
          <button
            className={`navbar-tab ${activeTab === 'rooms' ? 'active' : ''}`}
            onClick={() => onTabChange('rooms')}
            id="tab-rooms"
          >
            <span className="tab-icon">🏠</span>
            Rooms
          </button>
          <button
            className={`navbar-tab ${activeTab === 'complaints' ? 'active' : ''}`}
            onClick={() => onTabChange('complaints')}
            id="tab-complaints"
          >
            <span className="tab-icon">📋</span>
            Complaints
          </button>
        </div>
      </div>
    </nav>
  );
}
