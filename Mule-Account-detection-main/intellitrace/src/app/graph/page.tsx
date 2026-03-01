'use client';

import Topbar from '@/components/Topbar';
import { useState } from 'react';

const graphNavItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/graph', label: 'Graph Intelligence' },
  { href: '/alerts', label: 'Alerts' },
  { href: '#', label: 'Settings' },
];

const entityFilters = [
  { label: 'Accounts', count: 12, color: '#3b82f6', checked: true },
  { label: 'Devices', count: 8, color: '#06b6d4', checked: true },
  { label: 'IP Addresses', count: 4, color: '#ef4444', checked: true },
];

const investigations = [
  {
    id: 'CASE-9021',
    severity: 'CRITICAL',
    title: 'Money Muling Ring - NYC',
    time: '2m ago',
  },
  {
    id: 'CASE-8842',
    severity: 'HIGH',
    title: 'Suspicious IP Cluster',
    time: '4h ago',
  },
];

const activityLog = [
  { time: 'Today, 10:42 AM', title: 'Large Transfer Out', desc: 'Sent $4,500 to Account #8812', dot: '#ef4444' },
  { time: 'Today, 10:30 AM', title: 'New Device Login', desc: 'iPhone 13 from IP 192.168.4.22', dot: '#f97316' },
  { time: 'Yesterday, 4:15 PM', title: 'ATM Withdrawal', desc: '$200 at ATM #402', dot: '#64748b' },
];

const topFlags = [
  { icon: '⚡', text: 'Rapid velocity of funds transfer (> $10k in 1hr)' },
  { icon: '🌐', text: 'Login from high-risk jurisdiction (Russia)' },
  { icon: '🔗', text: 'Linked to known mule device D-4421' },
];

export default function GraphPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('Last 24 Hours');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Topbar navItems={graphNavItems} searchPlaceholder="Search entity ID, IP..." userInitials="JD" />

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 340px', minHeight: 'calc(100vh - 56px)' }}>
        {/* Left Filters Panel */}
        <div style={{
          background: 'var(--bg-sidebar)',
          borderRight: '1px solid var(--border-color)',
          padding: '20px 16px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Filters</h3>
            <span style={{ fontSize: '12px', color: 'var(--accent-blue)', cursor: 'pointer' }}>Reset</span>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Time Range</label>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              fontSize: '13px'
            }}>
              <span>{selectedTimeRange}</span>
              <span style={{ color: 'var(--text-muted)' }}>▾</span>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>Entity Types</label>
            {entityFilters.map((f) => (
              <div key={f.label} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: '10px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div className={`custom-checkbox ${f.checked ? 'checked' : ''}`} style={{ borderColor: f.color, background: f.checked ? f.color : 'transparent' }}>
                    {f.checked && <span style={{ fontSize: '10px', color: 'white' }}>✓</span>}
                  </div>
                  <span style={{ fontSize: '13px' }}>{f.label}</span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{f.count}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Min Risk Score</span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-orange)' }}>85+</span>
            </div>
            <div style={{
              height: '4px', background: 'var(--bg-primary)', borderRadius: '2px', overflow: 'hidden'
            }}>
              <div style={{ width: '85%', height: '100%', background: 'linear-gradient(90deg, var(--accent-yellow), var(--accent-red))', borderRadius: '2px' }} />
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-muted)', marginBottom: '12px' }}>Active Investigations</h4>
            {investigations.map((inv) => (
              <div key={inv.id} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '8px',
                cursor: 'pointer',
                transition: 'border-color 0.2s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'monospace' }}>{inv.id}</span>
                  <span className={`badge ${inv.severity === 'CRITICAL' ? 'badge-critical' : 'badge-high'}`}>{inv.severity}</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{inv.title}</p>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                  {inv.time}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
            <button className="sidebar-btn" style={{ width: '100%' }}>+ New Investigation</button>
          </div>
        </div>

        {/* Center: Network Graph */}
        <div style={{ position: 'relative', background: 'var(--bg-primary)' }}>
          {/* Graph Legend */}
          <div style={{
            position: 'absolute', top: '16px', right: '16px',
            background: 'var(--bg-card)', border: '1px solid var(--border-color)',
            borderRadius: '8px', padding: '14px 18px', zIndex: 10
          }}>
            <h4 style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Graph Legend</h4>
            {[
              { color: '#3b82f6', label: 'Account' },
              { color: '#a855f7', label: 'Device' },
              { color: '#06b6d4', label: 'IP/Location' },
              { color: '#ef4444', label: 'High Risk' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                <span style={{ fontSize: '12px', color: item.color === '#ef4444' ? 'var(--accent-red)' : 'var(--text-secondary)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* SVG Network Graph */}
          <svg width="100%" height="100%" viewBox="0 0 600 600" style={{ minHeight: '100%' }}>
            {/* Connection lines */}
            <line x1="310" y1="250" x2="200" y2="170" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="5,5" />
            <line x1="310" y1="250" x2="420" y2="290" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="310" y1="250" x2="250" y2="380" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="5,5" />
            <line x1="310" y1="250" x2="380" y2="170" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="5,5" />
            <line x1="420" y1="290" x2="500" y2="200" stroke="#ef4444" strokeWidth="1.5" opacity="0.5" />

            {/* Device node (purple) - top */}
            <circle cx="200" cy="170" r="20" fill="none" stroke="#a855f7" strokeWidth="2" />
            <rect x="190" y="160" width="20" height="20" rx="3" fill="#a855f7" opacity="0.3" />
            <text x="200" y="173" textAnchor="middle" fill="white" fontSize="12">📱</text>

            {/* Primary Account node (blue) - center */}
            <circle cx="310" cy="250" r="28" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
            <circle cx="310" cy="250" r="18" fill="rgba(59,130,246,0.2)" />
            <text x="310" y="254" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">👤</text>
            {/* Badge count */}
            <circle cx="330" cy="225" r="10" fill="#f97316" />
            <text x="330" y="229" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">3</text>
            {/* Label */}
            <rect x="260" y="285" width="100" height="32" rx="6" fill="var(--bg-card)" stroke="var(--border-color)" />
            <text x="310" y="299" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Account #9092</text>
            <text x="310" y="311" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Primary Suspect</text>

            {/* Known Malicious IP (red) - right */}
            <circle cx="420" cy="290" r="22" fill="none" stroke="#ef4444" strokeWidth="2" />
            <circle cx="420" cy="290" r="14" fill="rgba(239,68,68,0.2)" />
            <text x="420" cy="294" textAnchor="middle" fill="#22c55e" fontSize="10">🌐</text>
            {/* IP Label */}
            <rect x="380" y="320" width="100" height="28" rx="6" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.3)" />
            <text x="430" y="333" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="600">192.168.4.22</text>
            <text x="430" y="344" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Known Malicious IP</text>

            {/* ATM node (bottom) */}
            <circle cx="250" cy="380" r="16" fill="none" stroke="#f97316" strokeWidth="1.5" />
            <text x="250" y="384" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700">ATM</text>

            {/* Another account (bottom right) */}
            <circle cx="370" cy="450" r="16" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5" />
            <text x="370" y="454" textAnchor="middle" fill="var(--text-muted)" fontSize="14">👤</text>

            {/* Extra IP node */}
            <circle cx="500" cy="200" r="18" fill="none" stroke="#22c55e" strokeWidth="1.5" />
            <circle cx="500" cy="200" r="10" fill="rgba(34,197,94,0.15)" />
            <text x="500" y="204" textAnchor="middle" fill="#22c55e" fontSize="10">🌐</text>
          </svg>

          {/* Zoom Controls */}
          <div style={{
            position: 'absolute', bottom: '20px', left: '20px',
            display: 'flex', flexDirection: 'column', gap: '4px'
          }}>
            <button style={{
              width: '32px', height: '32px', background: 'var(--bg-card)',
              border: '1px solid var(--border-color)', borderRadius: '6px',
              color: 'var(--text-secondary)', fontSize: '16px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>+</button>
            <button style={{
              width: '32px', height: '32px', background: 'var(--bg-card)',
              border: '1px solid var(--border-color)', borderRadius: '6px',
              color: 'var(--text-secondary)', fontSize: '16px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>−</button>
            <button style={{
              width: '32px', height: '32px', background: 'var(--bg-card)',
              border: '1px solid var(--border-color)', borderRadius: '6px',
              color: 'var(--text-secondary)', fontSize: '14px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>⛶</button>
          </div>
        </div>

        {/* Right Panel: Account Details */}
        <div style={{
          background: 'var(--bg-sidebar)',
          borderLeft: '1px solid var(--border-color)',
          padding: '20px',
          overflowY: 'auto'
        }}>
          {/* Account Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: 'rgba(59,130,246,0.2)', border: '2px solid var(--accent-blue)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px'
              }}>👤</div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Account #9092</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Type: Savings</p>
              </div>
            </div>
            <span style={{ color: 'var(--text-muted)', cursor: 'pointer', fontSize: '18px' }}>⋮</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <span className="badge badge-frozen">⚠ FROZEN</span>
            <span className="badge" style={{ background: 'rgba(100,116,139,0.2)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>Tier 1</span>
          </div>

          {/* Risk Analysis */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px' }}>🛡️</span>
              <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Risk Analysis</h4>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Overall Risk Score</span>
              <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent-red)' }}>92/100</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '92%', background: 'linear-gradient(90deg, var(--accent-red), #dc2626)' }} />
            </div>
          </div>

          {/* Top Flags */}
          <div style={{
            background: 'rgba(239,68,68,0.05)',
            border: '1px solid rgba(239,68,68,0.15)',
            borderRadius: '8px',
            padding: '14px',
            marginBottom: '20px'
          }}>
            <h5 style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '10px' }}>Top Flags</h5>
            {topFlags.map((flag, i) => (
              <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <span>{flag.icon}</span>
                <span>{flag.text}</span>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span>🕐</span>
              <h4 style={{ fontSize: '14px', fontWeight: 700 }}>Recent Activity</h4>
            </div>
            {activityLog.map((entry, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: entry.dot, marginTop: '6px', flexShrink: 0
                }} />
                <div>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>{entry.time}</p>
                  <h5 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>{entry.title}</h5>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{entry.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Buttons */}
          <div style={{
            display: 'flex', gap: '10px', paddingTop: '16px',
            borderTop: '1px solid var(--border-color)', marginTop: '16px'
          }}>
            <button className="btn btn-outline" style={{ flex: 1 }}>Expand Graph</button>
            <button className="btn btn-danger" style={{ flex: 1 }}>View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
}
