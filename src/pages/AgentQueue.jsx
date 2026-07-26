import React from 'react';

export default function AgentQueue({ queue }) {
  const statusPill = (status) => {
    const map = {
      open: ['status-open', 'Open'],
      progress: ['status-progress', 'In progress'],
      resolved: ['status-resolved', 'Resolved']
    };
    const [cls, label] = map[status] || map.open;
    return <span className={`status-pill ${cls}`}>{label}</span>;
  };

  const confBadge = (pct) => {
    const cls = pct >= 80 ? 'high' : pct >= 60 ? 'mid' : 'low';
    return <span className={`conf-pct ${cls}`} style={{ width: 'auto' }}>{pct}%</span>;
  };

  return (
    <div className="page active" id="page-queue">
      <p className="section-note">
        Questions the Copilot couldn't answer confidently, or that touch sensitive account actions, are escalated here as tickets for a human agent.
      </p>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Customer question</th>
              <th>Confidence</th>
              <th>Reason routed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="queue-tbody">
            {queue.slice().reverse().map(t => (
              <tr key={t.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--navy)' }}>
                  {t.id}
                </td>
                <td>{t.q}</td>
                <td>{confBadge(t.conf)}</td>
                <td>{t.reason}</td>
                <td>{statusPill(t.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {queue.length === 0 && (
          <div className="empty-state" id="queue-empty">
            <div className="ic">☍</div>
            No tickets yet — ask Copilot a sensitive or ambiguous question to see one land here.
          </div>
        )}
      </div>
    </div>
  );
}
