import React from 'react';

const pageMeta = {
  dashboard: { title:'Dashboard', sub:'Deflection performance for the NimbusDesk AI Support Copilot' },
  ask: { title:'Ask Copilot', sub:'Get an instant, cited answer from the approved knowledge base' },
  kb: { title:'Knowledge Base', sub:'Approved Tier-1 articles available to the Copilot' },
  queue: { title:'Agent Queue', sub:'Tickets escalated from Copilot conversations' },
  tests: { title:'Validation Tests', sub:'Regression checks for retrieval, confidence, and routing' },
};

export default function Topbar({ currentPage, onMenuClick }) {
  const meta = pageMeta[currentPage] || pageMeta.dashboard;
  const dateString = new Date().toLocaleDateString(undefined, { weekday:'long', month:'long', day:'numeric' });

  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="mobile-menu-btn" onClick={onMenuClick}>
          ☰
        </button>
        <div>
          <h2>{meta.title}</h2>
          <div className="sub">{meta.sub}</div>
        </div>
      </div>
      <div className="sub topbar-date">{dateString}</div>
    </div>
  );
}
