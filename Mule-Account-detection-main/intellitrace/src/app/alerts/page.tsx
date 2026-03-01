'use client';

import Sidebar from '@/components/Sidebar';
import { useEffect, useState, Fragment } from 'react';

type AlertRow = {
  id: string;
  transactionId: string;
  riskScore: number;
  muleProbability: number;
  clusterId: string;
  severity: 'CRITICAL' | 'HIGH';
  from_account: string;
  to_account: string;
  amount: number;
  channel: string;
  country?: string;
  createdAt: string;
};

const getRiskBadgeClass = (level: string) => {
  if (level === 'CRITICAL') return 'badge badge-critical';
  if (level === 'High Risk') return 'badge badge-high';
  if (level === 'Medium Risk') return 'badge badge-medium';
  return 'badge badge-low';
};

const toRiskLabel = (severity: AlertRow['severity'], score: number) => {
  if (severity === 'CRITICAL' || score >= 95) return 'CRITICAL';
  if (score >= 80) return 'High Risk';
  if (score >= 50) return 'Medium Risk';
  return 'Low Risk';
};

const getVelocityColor = (percent: number) => {
  if (percent > 80) return 'var(--accent-red)';
  if (percent > 50) return 'var(--accent-orange)';
  if (percent > 20) return 'var(--accent-yellow)';
  return 'var(--accent-green)';
};

export default function AlertsPage() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [rows, setRows] = useState<AlertRow[]>([]);

  useEffect(() => {
    async function loadAlerts() {
      try {
        const res = await fetch('http://localhost:4000/alerts');
        const data = await res.json();
        setRows(data);
        if (data.length > 0) {
          setExpandedRow(data[0].id);
        }
      } catch (e) {
        console.error('Failed to load alerts', e);
      }
    }
    loadAlerts();
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar variant="alerts" />
      <main className="main-content">
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div className="live-dot" style={{ background: 'var(--accent-green)' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-green)' }}>Live Monitoring</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '6px' }}>Alerts & Investigations</h1>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: 1.5 }}>
                Real-time detection queue for mule accounts and high-velocity transaction clusters.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-outline">
                <span>⬇</span> Export CSV
              </button>
              <button className="btn btn-primary">
                <span>+</span> New Investigation
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar" style={{ marginBottom: '24px' }}>
          <div className="filter-item">
            <span>🔍</span>
            <span>Search by Acc</span>
          </div>
          <div className="filter-item">
            Status: <strong style={{ color: 'var(--text-primary)' }}>All Open</strong> ▾
          </div>
          <div className="filter-item risk-filter">
            Risk Score: <strong>Critical & High</strong> ▾
          </div>
          <div className="filter-item">
            Country: <strong style={{ color: 'var(--text-primary)' }}>Any</strong> ▾
          </div>
          <div className="filter-item">
            Date: <strong style={{ color: 'var(--text-primary)' }}>Last 24h</strong> 📅
          </div>
          <button style={{
            background: 'none', border: '1px solid var(--border-color)',
            borderRadius: '6px', padding: '8px', color: 'var(--text-muted)',
            cursor: 'pointer', fontSize: '14px'
          }}>☰</button>
        </div>

        {/* Summary Stats */}
        <div className="grid-4" style={{ marginBottom: '24px' }}>
          <div className="stat-card" style={{ borderLeft: '3px solid var(--accent-red)' }}>
            <span className="stat-label">Critical Alerts</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>24</span>
              <span style={{ fontSize: '24px' }}>🔴</span>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid var(--accent-orange)' }}>
            <span className="stat-label">High Risk</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>108</span>
              <span style={{ fontSize: '24px' }}>⚠️</span>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid var(--accent-blue)' }}>
            <span className="stat-label">Under Review</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>56</span>
              <span style={{ fontSize: '24px' }}>🔍</span>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid var(--accent-green)' }}>
            <span className="stat-label">Resolved (24h)</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>892</span>
              <span style={{ fontSize: '24px' }}>✅</span>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>
                  <div className="custom-checkbox" />
                </th>
                <th>Account ID</th>
                <th>Risk Score</th>
                <th>Cluster Size</th>
                <th>Velocity Index</th>
                <th>Country</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <Fragment key={row.id}>
                  <tr style={{
                    background: expandedRow === row.id ? 'rgba(59,130,246,0.05)' : 'transparent'
                  }}>
                    <td>
                      <div className={`custom-checkbox ${expandedRow === row.id ? 'checked' : ''}`}
                        onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)}>
                        {expandedRow === row.id && <span style={{ fontSize: '10px', color: 'white' }}>✓</span>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '16px' }}>{row.channel === 'ATM' ? '🏧' : '💳'}</span>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}>{row.id}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            {row.from_account} → {row.to_account}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={getRiskBadgeClass(row.riskLevel)}>
                        {toRiskLabel(row.severity, row.riskScore)} ({row.riskScore})
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>🔗</span>
                        <span>{row.clusterId}</span>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ marginBottom: '4px' }}>
                          {row.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
                        </div>
                        <div className="velocity-bar">
                          <div className="fill" style={{
                            width: `${Math.min(row.riskScore, 100)}%`,
                            background: getVelocityColor(row.riskScore)
                          }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{row.country || '—'}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button style={{
                          background: 'none', border: 'none',
                          color: 'var(--text-muted)', cursor: 'pointer', fontSize: '16px'
                        }}>⋮</button>
                        <button style={{
                          background: 'none', border: 'none',
                          color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px',
                          transform: expandedRow === row.id ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s'
                        }}
                          onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)}
                        >▼</button>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded Row */}
                  {expandedRow === row.id && (
                    <tr key={`${row.id}-expanded`}>
                      <td colSpan={7} style={{ padding: '20px', background: 'var(--bg-card)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: '20px' }}>
                          {/* Network Topology */}
                          <div style={{
                            background: 'var(--bg-primary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            padding: '16px'
                          }}>
                            <h5 style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>Network Topology</h5>
                            <svg width="100%" height="140" viewBox="0 0 200 140">
                              <circle cx="60" cy="40" r="8" fill="#3b82f6" opacity="0.6" />
                              <circle cx="100" cy="70" r="10" fill="#3b82f6" />
                              <circle cx="140" cy="50" r="6" fill="#a855f7" opacity="0.6" />
                              <circle cx="80" cy="100" r="6" fill="#ef4444" />
                              <circle cx="130" cy="90" r="7" fill="#f97316" opacity="0.7" />
                              <line x1="60" y1="40" x2="100" y2="70" stroke="#1e293b" strokeWidth="1" />
                              <line x1="100" y1="70" x2="140" y2="50" stroke="#1e293b" strokeWidth="1" />
                              <line x1="100" y1="70" x2="80" y2="100" stroke="#ef4444" strokeWidth="1" opacity="0.5" />
                              <line x1="100" y1="70" x2="130" y2="90" stroke="#1e293b" strokeWidth="1" />
                            </svg>
                            <button className="btn btn-ghost" style={{ fontSize: '11px', marginTop: '8px', width: '100%', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                              Expand Graph
                            </button>
                          </div>

                          {/* Risk Analysis */}
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                              <span style={{ color: 'var(--accent-red)' }}>⚠</span>
                              <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Risk Analysis: Mule Account Behavior</h4>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                              This account exhibits high-velocity layering patterns typical of money laundering.
                              Sudden influx of small transactions followed by immediate dispersal to international
                              endpoints (RU, CN).
                            </p>
                            <div style={{ display: 'flex', gap: '16px' }}>
                              <div style={{
                                background: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                padding: '12px 16px',
                                flex: 1
                              }}>
                                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '4px' }}>Time to Detect</div>
                                <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'monospace' }}>0.45s</div>
                              </div>
                              <div style={{
                                background: 'var(--bg-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                padding: '12px 16px',
                                flex: 1
                              }}>
                                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '4px' }}>Associated Value</div>
                                <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'monospace' }}>$142,500.00</div>
                              </div>
                            </div>
                          </div>

                          {/* AI Confidence + Actions */}
                          <div>
                            <div style={{
                              background: 'var(--bg-primary)',
                              border: '1px solid var(--border-color)',
                              borderRadius: '8px',
                              padding: '16px',
                              marginBottom: '16px'
                            }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>AI Confidence</span>
                                <span style={{ fontSize: '28px', fontWeight: 800 }}>98%</span>
                              </div>
                              <div className="progress-bar" style={{ height: '6px' }}>
                                <div className="progress-fill" style={{ width: '98%', background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))' }} />
                              </div>
                              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>Model: Fraud-V4.2 (Ensemble)</p>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Ignore</button>
                              <button className="btn" style={{ flex: 1, justifyContent: 'center', background: 'var(--accent-orange)', color: 'white', borderColor: 'var(--accent-orange)' }}>Flag</button>
                              <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center' }}>Block</button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
