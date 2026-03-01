'use client';

import Topbar from '@/components/Topbar';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useState, useEffect } from 'react';

const analyticsNav = [
  { href: '/', label: 'Dashboard' },
  { href: '/alerts', label: 'Accounts' },
  { href: '/graph', label: 'Network Graph' },
  { href: '/analytics', label: 'Analytics' },
  { href: '#', label: 'Settings' },
];

const channelData = [
  { day: 'Mon', mobile: 20, web: 15, api: 10 },
  { day: 'Tue', mobile: 25, web: 20, api: 12 },
  { day: 'Wed', mobile: 30, web: 25, api: 18 },
  { day: 'Thu', mobile: 35, web: 28, api: 22 },
  { day: 'Fri', mobile: 55, web: 35, api: 25 },
  { day: 'Sat', mobile: 65, web: 45, api: 30 },
  { day: 'Sun', mobile: 50, web: 40, api: 28 },
];

const riskDistribution = [
  { label: 'Critical (90-100)', percent: 12, color: 'var(--accent-red)', textColor: 'var(--accent-red)' },
  { label: 'High (75-90)', percent: 24, color: 'var(--accent-orange)', textColor: 'var(--accent-orange)' },
  { label: 'Medium (50-75)', percent: 38, color: 'var(--accent-yellow)', textColor: 'var(--accent-yellow)' },
  { label: 'Low (0-50)', percent: 26, color: 'var(--accent-blue)', textColor: 'var(--text-secondary)' },
];

const recentAlerts = [
  { icon: '🔴', title: 'Layering Detected', desc: 'Account #8821 • $45,000 transfer', time: '2m ago', color: 'var(--accent-red)' },
  { icon: '🟠', title: 'Mule Ring Activity', desc: 'Cluster detected in Region EU-West', time: '14m ago', color: 'var(--accent-orange)' },
  { icon: '🔵', title: 'Structuring Pattern', desc: 'Multiple small transactions flagged', time: '1h ago', color: 'var(--accent-blue)' },
  { icon: '🟣', title: 'KYC Mismatch', desc: 'Document validation failed', time: '3h ago', color: 'var(--accent-purple)' },
];

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Topbar navItems={analyticsNav} searchPlaceholder="Search accounts..." userInitials="AV" />

      <main style={{ padding: '32px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Analytics & Performance</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Real-time insights into GNN accuracy, fraud detection and cross-border mule rings.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-outline">
              📅 Last 30 Days
            </button>
            <button className="btn btn-primary">
              ⬇ Export Report
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid-4" style={{ marginBottom: '24px' }}>
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">False Positive Rate</span>
              <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--accent-blue)' }}>📊</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>0.4%</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>↓0.1%</span>
            </div>
            <span className="stat-subtitle">vs. previous 30 days</span>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">Precision</span>
              <div className="stat-icon" style={{ background: 'rgba(168,85,247,0.15)', color: 'var(--accent-purple)' }}>🎯</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>98.2%</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>↑1.2%</span>
            </div>
            <span className="stat-subtitle">Model confidence score</span>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">High Risk Alerts</span>
              <div className="stat-icon" style={{ background: 'rgba(249,115,22,0.15)', color: 'var(--accent-orange)' }}>⚠️</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>142</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-orange)' }}>↑5</span>
            </div>
            <span className="stat-subtitle">Requires immediate action</span>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-label">GNN Accuracy</span>
              <div className="stat-icon" style={{ background: 'rgba(168,85,247,0.15)', color: 'var(--accent-purple)' }}>🧠</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="stat-value" style={{ fontSize: '28px' }}>99.1%</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>↑0.2%</span>
            </div>
            <span className="stat-subtitle">Graph Neural Network performance</span>
          </div>
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '24px' }}>
          {/* Fraud Attempts by Channel */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Fraud Attempts by Channel</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Comparison across digital touchpoints</p>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '11px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6' }} /> Mobile
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06b6d4' }} /> Web
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7' }} /> API
                </span>
              </div>
            </div>
            <div style={{ height: '250px' }}>
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={channelData}>
                    <defs>
                      <linearGradient id="gradientMobile" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gradientWeb" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Area type="monotone" dataKey="mobile" stroke="#3b82f6" strokeWidth={2} fill="url(#gradientMobile)" />
                    <Area type="monotone" dataKey="web" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 5" fill="url(#gradientWeb)" />
                    <Area type="monotone" dataKey="api" stroke="#a855f7" strokeWidth={1.5} fill="transparent" strokeDasharray="3 3" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Risk Score Distribution */}
          <div className="card">
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Risk Score Distribution</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Accounts flagged by risk level</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '32px' }}>
              {riskDistribution.map((item) => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: item.textColor }}>{item.percent}%</span>
                  </div>
                  <div className="progress-bar" style={{ height: '6px' }}>
                    <div className="progress-fill" style={{ width: `${item.percent * 2.5}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Cross-Border + Recent Alerts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '40px' }}>
          {/* Cross-Border Activity */}
          <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
            <div style={{ padding: '20px', position: 'absolute', top: 0, left: 0, zIndex: 2 }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Cross-Border Activity</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Real-time mule transaction flow</p>
            </div>
            <div style={{
              background: '#0a1628',
              height: '350px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* World map background */}
              <svg width="100%" height="100%" viewBox="0 0 800 400" style={{ opacity: 0.15 }}>
                <path d="M120,120 Q180,80 240,100 Q280,85 320,95 Q340,110 320,140 Q280,160 240,155 Q200,165 160,150 Q130,140 120,120Z" fill="#3b82f6" />
                <path d="M350,80 Q420,50 500,70 Q560,65 600,90 Q620,120 600,150 Q570,180 520,190 Q480,200 440,180 Q400,170 370,140 Q345,110 350,80Z" fill="#3b82f6" />
                <path d="M380,200 Q420,190 460,210 Q480,240 460,260 Q430,280 400,270 Q375,250 380,200Z" fill="#3b82f6" />
                <path d="M150,200 Q200,180 250,200 Q270,230 250,260 Q220,290 180,280 Q150,260 140,230 Q145,210 150,200Z" fill="#3b82f6" />
                <path d="M600,180 Q650,170 700,190 Q720,220 700,260 Q660,290 620,280 Q590,260 580,230 Q585,200 600,180Z" fill="#3b82f6" />
                <path d="M640,300 Q680,290 720,310 Q740,340 720,360 Q680,370 650,355 Q630,340 640,300Z" fill="#3b82f6" />
              </svg>

              {/* Flow dots */}
              <div style={{
                position: 'absolute', left: '20%', top: '50%',
                width: '10px', height: '10px', background: 'var(--accent-blue)',
                borderRadius: '50%', boxShadow: '0 0 10px var(--accent-blue)'
              }} />
              <div style={{
                position: 'absolute', left: '45%', top: '65%',
                width: '8px', height: '8px', background: 'var(--accent-orange)',
                borderRadius: '50%', boxShadow: '0 0 10px var(--accent-orange)'
              }} />
              <div style={{
                position: 'absolute', left: '75%', top: '55%',
                width: '6px', height: '6px', background: 'var(--accent-cyan)',
                borderRadius: '50%', boxShadow: '0 0 8px var(--accent-cyan)',
                opacity: 0.6
              }} />

              {/* Dashed flow line */}
              <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                <line x1="20%" y1="50%" x2="45%" y2="65%" stroke="var(--accent-blue)" strokeWidth="1" strokeDasharray="6,4" opacity="0.5" />
                <line x1="45%" y1="65%" x2="75%" y2="55%" stroke="var(--accent-blue)" strokeWidth="1" strokeDasharray="6,4" opacity="0.3" />
              </svg>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Recent Alerts</h3>
              <a href="/alerts" style={{ fontSize: '12px', color: 'var(--accent-orange)', textDecoration: 'none', fontWeight: 500 }}>View All</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentAlerts.map((alert, i) => (
                <div key={i} style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'border-color 0.2s',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    background: `${alert.color}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '16px', flexShrink: 0
                  }}>{alert.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>{alert.title}</h5>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{alert.desc}</p>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', flexShrink: 0 }}>{alert.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <span>© 2024 IntelliTrace Inc. All rights reserved.</span>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Support</a>
          </div>
        </div>
      </main>
    </div>
  );
}
