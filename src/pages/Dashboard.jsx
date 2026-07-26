import React from 'react';
import { gapTopics } from '../utils/data';

export default function Dashboard() {
  const chartData = [
    { d: 'Mon', ai: 62, esc: 9 }, { d: 'Tue', ai: 71, esc: 11 }, { d: 'Wed', ai: 58, esc: 14 },
    { d: 'Thu', ai: 80, esc: 8 }, { d: 'Fri', ai: 74, esc: 12 }, { d: 'Sat', ai: 33, esc: 4 }, { d: 'Sun', ai: 29, esc: 3 },
  ];
  const max = Math.max(...chartData.map(x => x.ai + x.esc));

  return (
    <div className="page active" id="page-dashboard">
      <div className="kpi-grid">
        <div className="card kpi-card">
          <div className="kpi-label">Deflection rate</div>
          <div className="kpi-value">68%</div>
          <div className="kpi-delta up">▲ 6.2 pts vs last month</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">Median first response</div>
          <div className="kpi-value">42s</div>
          <div className="kpi-delta up">▼ from 4h 12m pre-Copilot</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">Rated accuracy</div>
          <div className="kpi-value">91%</div>
          <div className="kpi-delta flat">of 1,204 rated answers</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">Escalations (7d)</div>
          <div className="kpi-value">23</div>
          <div className="kpi-delta down">▲ 3 vs prior week</div>
        </div>
      </div>

      <div className="row-2">
        <div className="card">
          <h3>Weekly ticket volume <span className="tag">AI-resolved vs escalated</span></h3>
          <div className="bars" id="bars-chart">
            {chartData.map(x => {
              const total = x.ai + x.esc;
              const h = Math.round((total / max) * 100);
              const aiH = Math.round((x.ai / total) * h);
              const escH = h - aiH;
              return (
                <div key={x.d} className="bar-col">
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100px', width: '100%', alignItems: 'center' }}>
                    <div className="bar" style={{ height: `${escH}px`, background: 'linear-gradient(180deg,#C25A3A,#A6373A)', maxWidth: '26px' }}></div>
                    <div className="bar" style={{ height: `${aiH}px` }}></div>
                  </div>
                  <div className="bar-lbl">{x.d}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card">
          <h3>Top content gaps <span className="tag">questions with no confident match</span></h3>
          <ul className="gap-list" id="gap-list">
            {gapTopics.map((g, idx) => (
              <li key={idx}>
                <span>{g.q}</span>
                <span className="gap-count">{g.n}×</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row-2">
        <div className="card">
          <h3>Quality KPIs</h3>
          <div className="quality-row"><span>Customer satisfaction (CSAT)</span><span className="qv">4.6 / 5</span></div>
          <div className="quality-row"><span>Answer completeness</span><span className="qv">88%</span></div>
          <div className="quality-row"><span>Citation accuracy</span><span className="qv">96%</span></div>
          <div className="quality-row"><span>Hallucination rate</span><span className="qv">1.8%</span></div>
          <div className="quality-row"><span>Avg. articles reviewed / answer</span><span className="qv">1.4</span></div>
        </div>
        <div className="card">
          <h3>Confidence distribution <span className="tag">last 500 queries</span></h3>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
              <span>High (≥ 80%)</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--teal)', fontWeight: 600 }}>61%</span>
            </div>
            <div className="conf-track"><div className="conf-seg fill-high" style={{ flex: 0.61 }}></div><div className="conf-seg" style={{ flex: 0.39 }}></div></div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
              <span>Medium (60–79%)</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber)', fontWeight: 600 }}>24%</span>
            </div>
            <div className="conf-track"><div className="conf-seg fill-mid" style={{ flex: 0.24 }}></div><div className="conf-seg" style={{ flex: 0.76 }}></div></div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
              <span>Low (&lt; 60%, routed to human)</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--brick)', fontWeight: 600 }}>15%</span>
            </div>
            <div className="conf-track"><div className="conf-seg fill-low" style={{ flex: 0.15 }}></div><div className="conf-seg" style={{ flex: 0.85 }}></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
