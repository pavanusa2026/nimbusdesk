import React, { useState } from 'react';
import { retrieve } from '../utils/retrieval';
import { mkTicket } from '../utils/data';

export default function AskCopilot({ onToast, onQueueTicket }) {
  const [question, setQuestion] = useState('');
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [ticketId, setTicketId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [serverError, setServerError] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) {
      setError(true);
      setErrorMsg('Please enter a question before asking Copilot.');
      setResult(null);
      setServerError(false);
      return;
    }
    if (question.trim().length < 10) {
      setError(true);
      setErrorMsg('Please enter a more descriptive question (at least 10 characters).');
      setResult(null);
      setServerError(false);
      return;
    }
    setError(false);
    setFeedback(null);
    setResult(null);
    setServerError(false);
    setIsSearching(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate 10% chance of server error
    if (Math.random() < 0.1) {
      setServerError(true);
      setIsSearching(false);
      return;
    }

    const res = retrieve(question.trim());
    const escalate = res.sensitive || res.confidence < 60 || !res.article;
    setResult({ ...res, escalate, question: question.trim() });
    setIsSearching(false);

    if (escalate) {
      const reason = res.sensitive
        ? 'Sensitive account/billing action'
        : (!res.article ? 'No confident knowledge base match' : 'Below confidence threshold');
      const ticket = mkTicket(question.trim(), res.confidence, reason, 'open', '—');
      setTicketId(ticket.id);
      onQueueTicket(ticket);
      onToast(`Escalated — ticket ${ticket.id} created`);
    } else {
      setTicketId(null);
    }
  };

  const handleExample = (text) => {
    setQuestion(text);
    setError(false);
  };

  const handleFeedback = (dir) => {
    setFeedback(dir);
    onToast(dir === 'up' ? 'Feedback recorded: helpful' : 'Feedback recorded: needs review');
  };

  const examples = [
    'How do I reset my password?',
    'Can we set up SAML SSO for our team?',
    'I want a full refund and to delete my account immediately',
    'How do I export all our data before offboarding?'
  ];

  return (
    <div className="page active" id="page-ask">
      <div className="ask-wrap">
        <p className="section-note">
          Ask a Tier-1 support question the way a customer would. The Copilot retrieves the closest approved article, drafts an answer, and shows how confident it is — low-confidence or sensitive questions are routed to a human agent instead of guessed at.
        </p>
        <div className="ask-box">
          <textarea
            id="ask-input"
            placeholder="e.g. How do I connect Jira to our workspace?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          ></textarea>
          <div className="field-error" style={{ display: error ? 'block' : 'none' }}>
            {errorMsg}
          </div>
          <div className="ask-controls">
            <span style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>Simulated retrieval over 7 approved articles</span>
            <button className="btn btn-primary" style={{ width: 'auto' }} onClick={handleAsk} disabled={isSearching}>
              {isSearching ? <><span className="spinner"></span> Searching...</> : 'Ask Copilot →'}
            </button>
          </div>
          <div className="example-chips">
            {examples.map((ex, i) => (
              <div key={i} className="chip" onClick={() => handleExample(ex)}>
                {ex}
              </div>
            ))}
          </div>
        </div>

        {serverError && (
          <div className="error-banner">
            <span>⚠</span>
            <div>
              <strong>Service Unavailable.</strong> The Copilot service is temporarily unable to process your request. Please try again in a moment.
            </div>
          </div>
        )}

        {isSearching && (
          <div className="answer-card show">
            <div className="skeleton-text title"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text short"></div>
          </div>
        )}

        {result && !isSearching && (
          <div className={`answer-card show ${result.escalate ? 'escalated' : ''}`}>
            <div className="answer-header">
              <div>
                <div className="q-echo">You asked</div>
                <div className="answer-text" style={{ fontWeight: 600 }}>{result.question}</div>
              </div>
              <div className="conf-meter" style={{ minWidth: '160px' }}>
                <div className="conf-track">
                  <div className={`conf-seg ${result.confidence >= 80 ? 'fill-high' : result.confidence >= 60 ? 'fill-mid' : 'fill-low'}`} style={{ flex: result.confidence / 100 }}></div>
                  <div className="conf-seg" style={{ flex: 1 - result.confidence / 100 }}></div>
                </div>
                <div className={`conf-pct ${result.confidence >= 80 ? 'high' : result.confidence >= 60 ? 'mid' : 'low'}`}>{result.confidence}%</div>
              </div>
            </div>

            {result.escalate ? (
              <>
                <div className="escalation-banner">
                  <span>⚠</span>
                  <div>
                    <strong>Routed to a human agent.</strong> This question {result.sensitive ? 'involves a sensitive account or billing action' : 'did not match an approved article with enough confidence'}, so Copilot created a ticket instead of guessing. A support agent will follow up.
                  </div>
                </div>
                <div style={{ marginTop: '14px', fontSize: '12.5px', color: 'var(--ink-muted)' }}>
                  Ticket <strong style={{ color: 'var(--navy)', fontFamily: 'var(--font-mono)' }}>{ticketId}</strong> created and added to the Agent Queue.
                </div>
              </>
            ) : (
              <>
                {(() => {
                  const sanitizedBody = window.DOMPurify ? window.DOMPurify.sanitize(result.article.body) : result.article.body;
                  return <div className="answer-text" dangerouslySetInnerHTML={{ __html: sanitizedBody }} />;
                })()}
                <div className="source-chip">📄 Source: {result.article.title}</div>
                <div className="feedback-row">
                  <span style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>Was this helpful?</span>
                  <button className={`fb-btn ${feedback === 'up' ? 'selected-up' : ''}`} onClick={() => handleFeedback('up')}>👍 Yes</button>
                  <button className={`fb-btn ${feedback === 'down' ? 'selected-down' : ''}`} onClick={() => handleFeedback('down')}>👎 No</button>
                  <span className="fb-note" id="fb-note">
                    {feedback === 'up' && 'Thanks — logged as accurate.'}
                    {feedback === 'down' && 'Thanks — flagged for review.'}
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
