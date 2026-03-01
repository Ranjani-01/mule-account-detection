'use client';

import Topbar from '@/components/Topbar';

const casesNav = [
  { href: '/', label: 'Dashboard' },
  { href: '/alerts', label: 'Reports' },
  { href: '/cases', label: 'Cases' },
  { href: '#', label: 'Settings' },
];

const shapValues = [
  { label: 'Transaction Velocity', value: '+42.5%', percent: 85, color: 'var(--accent-red)' },
  { label: 'Geo Mismatch', value: '+28.2%', percent: 56, color: 'var(--accent-orange)' },
  { label: 'Device Fingerprint', value: '+15.4%', percent: 30, color: 'var(--accent-blue)' },
  { label: 'Beneficiary Age', value: '+5.1%', percent: 10, color: 'var(--accent-blue)' },
];

const eventLog = [
  { dot: '#ef4444', title: 'Large Outbound Transfer', desc: 'Triggered "Mule Pattern A". $12,500 transferred to new external payee.', time: '12m ago' },
  { dot: '#ef4444', title: 'New Device Login', desc: 'Login detected from previously unseen device ID.', time: '15m ago' },
  { dot: '#94a3b8', title: 'Balance Inquiry', desc: 'User checked balance via Mobile App.', time: '18m ago' },
  { dot: '#22c55e', title: 'Incoming Deposit', desc: 'Payroll deposit received ($12,500). Source verified.', time: '1h ago' },
];

const profileDetails = [
  { label: 'Account ID', value: '9928-1120-44' },
  { label: 'Device Model', value: 'iPhone 14 Pro (New)' },
  { label: 'Last IP Location', value: '🇬🇧 London, UK' },
  { label: 'Avg. Daily Balance', value: '$4,200.00' },
];

export default function CasesPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Topbar
        navItems={casesNav}
        searchPlaceholder="Search accounts, IDs..."
        userInitials="JS"
      />

      <main style={{ padding: '24px 32px', maxWidth: '1100px', margin: '0 auto' }}>
        {/* Case Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span className="badge badge-critical" style={{ fontWeight: 700 }}>HIGH CRITICALITY</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Case ID: #8821-XJ</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '8px' }}>High-Risk Mule Activity</h1>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Forensic AI Explainability Report • Flagged 12 mins ago • Assigned to{' '}
                <a href="#" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>Fraud Ops Team Alpha</a>
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-outline">👁 Audit Log</button>
              <button className="btn btn-outline">↗ Share</button>
              <button className="btn btn-danger">⬇ Export PDF</button>
            </div>
          </div>
        </div>

        {/* Top Row: Risk Vector + AI Feature + Entity Profile */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          {/* Risk Vector Analysis */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '2px' }}>Risk Vector Analysis</h3>
                <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Multi-dimensional scoring</p>
              </div>
              <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>🎯</span>
            </div>

            {/* SVG Radar Chart */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              <svg width="200" height="200" viewBox="0 0 200 200">
                {/* Background grid */}
                {[80, 60, 40, 20].map((r) => (
                  <polygon key={r}
                    points={`100,${100 - r} ${100 + r * 0.95},${100 - r * 0.31} ${100 + r * 0.59},${100 + r * 0.81} ${100 - r * 0.59},${100 + r * 0.81} ${100 - r * 0.95},${100 - r * 0.31}`}
                    fill="none"
                    stroke="var(--border-color)"
                    strokeWidth="0.5"
                  />
                ))}

                {/* Axis lines */}
                {[
                  [100, 20], [176, 69], [147, 181], [53, 181], [24, 69]
                ].map(([x, y], i) => (
                  <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="var(--border-color)" strokeWidth="0.5" />
                ))}

                {/* Data polygon */}
                <polygon
                  points="100,28 168,75 140,170 60,165 35,72"
                  fill="rgba(239,68,68,0.15)"
                  stroke="var(--accent-red)"
                  strokeWidth="2"
                />

                {/* Data points */}
                {[
                  [100, 28], [168, 75], [140, 170], [60, 165], [35, 72]
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="3" fill="var(--accent-red)" />
                ))}

                {/* Labels */}
                <text x="100" y="12" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Velocity</text>
                <text x="190" y="72" textAnchor="start" fill="var(--text-secondary)" fontSize="10">Identity</text>
                <text x="155" y="195" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Network</text>
                <text x="45" y="195" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Device</text>
                <text x="10" y="72" textAnchor="start" fill="var(--text-secondary)" fontSize="10">Geo</text>
                <text x="100" y="190" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Behavior</text>
              </svg>
            </div>

            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Overall Risk Score </span>
              <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--accent-red)' }}>94</span>
              <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/100</span>
            </div>
          </div>

          {/* AI Feature Contribution */}
          <div className="card">
            <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>AI Feature Contribution</h3>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Why this was flagged (SHAP Values)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {shapValues.map((item) => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: item.color }}>{item.value}</span>
                  </div>
                  <div className="progress-bar" style={{ height: '6px' }}>
                    <div className="progress-fill" style={{ width: `${item.percent}%`, background: item.color }} />
                  </div>
                  {item.label === 'Transaction Velocity' && (
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>35 transactions in 10 minutes (Avg: 2)</p>
                  )}
                  {item.label === 'Geo Mismatch' && (
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>IP: Nigeria, Device: London, Card: USA</p>
                  )}
                  {item.label === 'Device Fingerprint' && (
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Known emulator detected</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Entity Profile */}
          <div className="card">
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: 'var(--bg-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '20px', border: '2px solid var(--border-color)'
              }}>👤</div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700 }}>James K. Miller</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Customer since 2019</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <span className="badge" style={{ background: 'rgba(59,130,246,0.2)', color: 'var(--accent-blue)', border: '1px solid rgba(59,130,246,0.3)' }}>KYC VERIFIED</span>
              <span className="badge badge-critical">FLAGGED</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {profileDetails.map((item) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.label}</span>
                  <span style={{ fontSize: '13px', fontWeight: 500, fontFamily: 'monospace' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Suspicious Routing Path + Live Event Log */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '16px', marginBottom: '16px' }}>
          {/* Suspicious Routing Path */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '2px' }}>Suspicious Routing Path</h3>
                <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>Visualizing fund movement</p>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button style={{
                  background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                  borderRadius: '4px', width: '28px', height: '28px',
                  color: 'var(--text-muted)', cursor: 'pointer', fontSize: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>🔍+</button>
                <button style={{
                  background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                  borderRadius: '4px', width: '28px', height: '28px',
                  color: 'var(--text-muted)', cursor: 'pointer', fontSize: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>🔍−</button>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              height: '280px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <svg width="100%" height="100%" viewBox="0 0 550 280">
                {/* Connection paths */}
                {/* Origin Bank -> Mule Account */}
                <line x1="100" y1="180" x2="240" y2="180" stroke="#64748b" strokeWidth="1.5" strokeDasharray="6,4" />
                <polygon points="230,177 240,180 230,183" fill="#64748b" />

                {/* Mule Account -> Crypto Wallet */}
                <line x1="280" y1="160" x2="380" y2="100" stroke="#ef4444" strokeWidth="2" />
                <polygon points="372,97 382,100 375,107" fill="#ef4444" />

                {/* Mule Account -> Poor Transfer */}
                <line x1="280" y1="200" x2="400" y2="240" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />

                {/* Origin Bank Node */}
                <rect x="50" y="160" width="90" height="50" rx="8" fill="var(--bg-card)" stroke="var(--border-color)" />
                <text x="95" y="180" textAnchor="middle" fill="var(--text-muted)" fontSize="20">🏦</text>
                <rect x="50" y="210" width="90" height="24" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
                <text x="95" y="225" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">Origin Bank</text>
                <text x="95" y="236" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Chase (US)</text>

                {/* Mule Account Node */}
                <circle cx="260" cy="180" r="28" fill="rgba(239,68,68,0.1)" stroke="var(--accent-red)" strokeWidth="2" />
                <text x="260" y="175" textAnchor="middle" fill="var(--accent-red)" fontSize="18">⚠</text>
                <rect x="210" y="215" width="100" height="28" rx="4" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.3)" />
                <text x="260" y="228" textAnchor="middle" fill="var(--accent-red)" fontSize="9" fontWeight="600">Mule Account</text>
                <text x="260" y="239" textAnchor="middle" fill="var(--text-muted)" fontSize="8">#8251..22</text>

                {/* Value label on path */}
                <rect x="380" y="50" width="52" height="20" rx="4" fill="rgba(239,68,68,0.2)" stroke="rgba(239,68,68,0.3)" />
                <text x="406" y="64" textAnchor="middle" fill="var(--accent-red)" fontSize="9" fontWeight="600">$12.5k</text>

                {/* Crypto Wallet Node */}
                <circle cx="400" cy="100" r="22" fill="rgba(59,130,246,0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
                <text x="400" y="105" textAnchor="middle" fill="var(--accent-blue)" fontSize="16">₿</text>
                <rect x="365" y="128" width="70" height="24" rx="4" fill="var(--bg-card)" stroke="var(--border-color)" />
                <text x="400" y="140" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">Crypto Wallet</text>
                <text x="400" y="150" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Binance (MGL)</text>

                {/* $200 label */}
                <rect x="400" y="220" width="40" height="18" rx="4" fill="rgba(34,197,94,0.15)" stroke="rgba(34,197,94,0.3)" />
                <text x="420" y="233" textAnchor="middle" fill="var(--accent-green)" fontSize="9" fontWeight="600">$200</text>

                {/* Poor Transfer Node */}
                <circle cx="430" cy="248" r="16" fill="var(--bg-card)" stroke="var(--border-color)" strokeWidth="1" />
                <text x="430" y="252" textAnchor="middle" fill="var(--text-muted)" fontSize="12">👤</text>
                <text x="430" y="275" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Poor Transfer</text>
              </svg>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#64748b' }} /> Normal Flow
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-red)' }} /> High Risk Transfer
              </span>
            </div>
          </div>

          {/* Live Event Log */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🕐</span>
                <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Live Event Log</h3>
              </div>
              <span className="badge badge-live" style={{ fontSize: '9px' }}>Live</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {eventLog.map((event, i) => (
                <div key={i} style={{
                  padding: '14px 0',
                  borderBottom: i < eventLog.length - 1 ? '1px solid var(--border-color)' : 'none'
                }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: event.dot, marginTop: '6px', flexShrink: 0
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 600 }}>{event.title}</h5>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{event.time}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{event.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', paddingTop: '12px' }}>
              <a href="#" style={{ color: 'var(--accent-blue)', fontSize: '12px', textDecoration: 'none', fontWeight: 500 }}>
                View Full History
              </a>
            </div>
          </div>
        </div>

        {/* Recommended Action Bar */}
        <div className="action-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'rgba(59,130,246,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px'
            }}>🛡</div>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '2px' }}>Recommended Action: Freeze Account</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>AI confidence is 94%. Immediate intervention prevents further loss.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-danger" style={{ background: 'rgba(239,68,68,0.2)', borderColor: 'var(--accent-red)' }}>Dismiss as False Positive</button>
            <button className="btn btn-danger">Execute Freeze</button>
          </div>
        </div>
      </main>
    </div>
  );
}
