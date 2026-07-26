import React from 'react';

export default function Sidebar({ currentPage, setCurrentPage, currentUser, onSignOut, queueCount, isOpen, onClose }) {
  const initials = currentUser?.name
    ? currentUser.name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : (currentUser?.email ? currentUser.email[0].toUpperCase() : 'U');

  const navItems = [
    { id: 'dashboard', icon: '▦', label: 'Dashboard' },
    { id: 'ask', icon: '◈', label: 'Ask Copilot' },
    { id: 'kb', icon: '▤', label: 'Knowledge Base' },
    { id: 'queue', icon: '☍', label: 'Agent Queue', badge: queueCount },
    { id: 'tests', icon: '✓', label: 'Validation Tests' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="brand-row">
        <div className="brand-mark">N</div>
        <div className="brand-name">NimbusDesk</div>
        <button className="mobile-close-btn" onClick={onClose}>✕</button>
      </div>
      
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
          onClick={() => setCurrentPage(item.id)}
        >
          <span className="ic">{item.icon}</span>
          <span className="lbl">{item.label}</span>
          {item.badge !== undefined && (
            <span className="badge" id="queue-badge">{item.badge}</span>
          )}
        </button>
      ))}

      <div className="sidebar-foot">
        {currentUser && (
          <div className="user-chip">
            <div className="avatar" id="avatar-initials">
              {initials}
            </div>
            <div className="user-meta">
              <div className="u-name" id="side-name">
                {currentUser.name || currentUser.email}
              </div>
              <div className="u-role" id="side-role">
                {currentUser.role || 'User'}{currentUser.company ? ` · ${currentUser.company}` : ''}
              </div>
            </div>
          </div>
        )}
        <button
          className="btn btn-ghost btn-sm"
          style={{ width: '100%', background: 'transparent', color: '#C7D2E8', borderColor: 'rgba(255,255,255,0.18)' }}
          onClick={onSignOut}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
