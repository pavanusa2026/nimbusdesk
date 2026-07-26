import React from 'react';
import { kb } from '../utils/data';

export default function KnowledgeBase() {
  return (
    <div className="page active" id="page-kb">
      <p className="section-note">
        The Copilot only answers from this approved set of Tier-1 articles. Anything outside this scope falls back to human review.
      </p>
      <div className="kb-grid" id="kb-grid">
        {kb.map(a => (
          <div key={a.id} className="kb-card">
            <div className="kb-cat">{a.cat}</div>
            <h4>{a.title}</h4>
            <p>{a.body}</p>
            <div className="kb-meta">
              <span>ID: {a.id}</span>
              <span>Approved ✓</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
