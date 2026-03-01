'use client';

import Sidebar from '@/components/Sidebar';
import { BarChart, Bar, XAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useState, useEffect } from 'react';

const velocityData = [
  { time: '00:00', mobile: 20, web: 15, api: 10 },
  { time: '06:00', mobile: 35, web: 22, api: 18 },
  { time: '12:00', mobile: 55, web: 40, api: 28 },
  { time: '18:00', mobile: 42, web: 35, api: 22 },
  { time: '23:59', mobile: 30, web: 25, api: 15 },
];

const pieData = [
  { name: 'API Gateway', value: 45, color: '#3b82f6' },
  { name: 'Mobile App', value: 30, color: '#06b6d4' },
  { name: 'Web Portal', value: 25, color: '#f97316' },
];

const riskEvents = [
  {
    id: 'TRX-9928',
    severity: 'CRITICAL',
    title: 'Large Transfer > $50k',
    score: 98,
    desc: 'Flagged: Rapid succession of transfers from new IP (Russia).',
    time: 'Just now',
    actions: ['Freeze', 'Investigate'],
  },
  {
    id: 'TRX-9927',
    severity: 'SUSPICIOUS',
    title: 'Velocity Spike',
    score: 74,
    desc: 'Flagged: 15 transactions in 2 minutes. Account age < 24h.',
    time: '2 min ago',
    actions: [],
  },
  {
    id: 'TRX-9926',
    severity: 'MONITOR',
    title: 'Device Mismatch',
    score: 45,
    desc: 'User logged in from new device type. Location consistent.',
    time: '5 min ago',
    actions: [],
  },
  {
    id: 'TRX-9925',
    severity: 'CRITICAL',
    title: 'Known Mule Match',
    score: 99,
    desc: 'Account linked to blacklist cluster #A44. Immediate block executed.',
    time: '8 min ago',
    actions: ['Frozen', 'Details'],
  },
];

const threatDots = [
  { x: 30, y: 45, color: '#ef4444' },
  { x: 55, y: 52, color: '#ef4444' },
  { x: 65, y: 42, color: '#f97316' },
];

// --- Reusable style constants ---
const colors = {
  bgPage: '#0a0e1a',
  bgCard: '#111827',
  bgCardInner: '#0d1220',
  border: '#1e293b',
  borderHover: '#2d3a52',
  textPrimary: '#e2e8f0',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  blue: '#3b82f6',
  red: '#ef4444',
  orange: '#f97316',
  yellow: '#eab308',
  green: '#22c55e',
  cyan: '#06b6d4',
  purple: '#a855f7',
};

export default function Dashboard() {
  const [activeMap, setActiveMap] = useState<'Map' | 'List'>('Map');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const miniChartBars1 = [60, 40, 70, 50, 80, 45, 90, 55, 65, 75, 50, 85];
  const miniChartBars2 = [50, 60, 40, 70, 55, 80, 45, 65, 75, 50, 60, 70];
  const miniChartBars3 = [70, 65, 60, 55, 50, 45, 55, 60, 50, 65, 55, 70];

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return { background: 'rgba(239,68,68,0.15)', color: colors.red, border: '1px solid rgba(239,68,68,0.3)' };
      case 'SUSPICIOUS':
        return { background: 'rgba(249,115,22,0.15)', color: colors.orange, border: '1px solid rgba(249,115,22,0.3)' };
      case 'MONITOR':
        return { background: 'rgba(59,130,246,0.15)', color: colors.blue, border: '1px solid rgba(59,130,246,0.3)' };
      default:
        return { background: 'rgba(100,116,139,0.15)', color: colors.textMuted, border: '1px solid rgba(100,116,139,0.3)' };
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return colors.red;
    if (score >= 60) return colors.orange;
    if (score >= 40) return colors.yellow;
    return colors.green;
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: colors.bgPage }}>
      <Sidebar variant="dashboard" />

      <main style={{
        marginLeft: '200px',
        padding: '28px 32px',
        flex: 1,
        minHeight: '100vh',
      }}>
        {/* ── Header ── */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '28px',
        }}>
          <div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 700,
              color: colors.textPrimary,
              marginBottom: '4px',
              letterSpacing: '-0.02em',
            }}>Executive Overview</h1>
            <p style={{ fontSize: '13px', color: colors.textMuted, fontWeight: 400 }}>
              Real-time mule account intelligence &amp; fraud detection.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* System Status Pill */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
            }}>
              <span style={{
                width: '8px', height: '8px',
                background: colors.green,
                borderRadius: '50%',
                boxShadow: `0 0 6px ${colors.green}`,
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{
                fontFamily: 'monospace',
                fontSize: '11px',
                fontWeight: 600,
                color: colors.green,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>System Online</span>
            </div>

            {/* Notification Bell */}
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <span style={{ fontSize: '20px', color: colors.textSecondary }}>🔔</span>
              <span style={{
                position: 'absolute', top: '-3px', right: '-3px',
                width: '8px', height: '8px',
                background: colors.red,
                borderRadius: '50%',
                border: `2px solid ${colors.bgPage}`,
              }} />
            </div>
          </div>
        </div>

        {/* ── Stat Cards Row ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginBottom: '24px',
        }}>
          {/* Card: Total Transactions */}
          <StatCard
            label="Total Transactions"
            value="8,492,012"
            changeText="+12.5%"
            changeDir="up"
            subText="vs last 24h"
            iconEmoji="📊"
            iconBg="rgba(59,130,246,0.12)"
            barColor={colors.blue}
            bars={miniChartBars1}
          />

          {/* Card: Suspicious Accounts */}
          <StatCard
            label="Suspicious Accounts"
            value="1,204"
            valueColor={colors.red}
            changeText="+2.1%"
            changeDir="up"
            changeColor={colors.orange}
            subText="critical attention"
            iconEmoji="👤"
            iconBg="rgba(239,68,68,0.12)"
            barColor={colors.red}
            bars={miniChartBars2}
          />

          {/* Card: Active Mule Clusters */}
          <StatCard
            label="Active Mule Clusters"
            value="42"
            changeText="-0.5%"
            changeDir="down"
            subText="mitigation active"
            iconEmoji="⚡"
            iconBg="rgba(234,179,8,0.12)"
            barColor={colors.yellow}
            bars={miniChartBars3}
          />
        </div>

        {/* ── Heatmap + Live Risk Feed ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 370px',
          gap: '20px',
          marginBottom: '24px',
        }}>
          {/* Global Threat Heatmap */}
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h3 style={cardTitleStyle}>Global Threat Heatmap</h3>
                <span style={{
                  fontSize: '9px', fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  padding: '3px 8px', borderRadius: '4px',
                  background: 'rgba(239,68,68,0.12)',
                  color: colors.red,
                  border: '1px solid rgba(239,68,68,0.25)',
                  animation: 'pulse 2s ease-in-out infinite',
                }}>Live Feed</span>
              </div>

              {/* Map / List toggle */}
              <div style={{
                display: 'flex',
                background: colors.bgPage,
                borderRadius: '6px',
                border: `1px solid ${colors.border}`,
                overflow: 'hidden',
              }}>
                {(['Map', 'List'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveMap(tab)}
                    style={{
                      padding: '5px 14px',
                      fontSize: '12px',
                      fontWeight: 500,
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      background: activeMap === tab ? colors.bgCard : 'transparent',
                      color: activeMap === tab ? colors.textPrimary : colors.textMuted,
                    }}
                  >{tab}</button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              marginBottom: '14px',
              maxWidth: '360px',
            }}>
              <span style={{ color: colors.textMuted, fontSize: '14px' }}>🔍</span>
              <input
                type="text"
                placeholder="Search region, IP, or Coordinates..."
                style={{
                  background: 'none', border: 'none', outline: 'none',
                  color: colors.textSecondary, fontSize: '13px', width: '100%',
                }}
              />
            </div>

            {/* Dark Map Area */}
            <div style={{
              height: '300px',
              background: colors.bgCardInner,
              borderRadius: '8px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <svg width="100%" height="100%" viewBox="0 0 800 400" style={{ opacity: 0.25 }}>
                <path d="M120,120 Q180,80 240,100 Q280,85 320,95 Q340,110 320,140 Q280,160 240,155 Q200,165 160,150 Q130,140 120,120Z" fill="#1e3a5f" />
                <path d="M350,80 Q420,50 500,70 Q560,65 600,90 Q620,120 600,150 Q570,180 520,190 Q480,200 440,180 Q400,170 370,140 Q345,110 350,80Z" fill="#1e3a5f" />
                <path d="M380,200 Q420,190 460,210 Q480,240 460,260 Q430,280 400,270 Q375,250 380,200Z" fill="#1e3a5f" />
                <path d="M150,200 Q200,180 250,200 Q270,230 250,260 Q220,290 180,280 Q150,260 140,230 Q145,210 150,200Z" fill="#1e3a5f" />
                <path d="M600,180 Q650,170 700,190 Q720,220 700,260 Q660,290 620,280 Q590,260 580,230 Q585,200 600,180Z" fill="#1e3a5f" />
                <path d="M640,300 Q680,290 720,310 Q740,340 720,360 Q680,370 650,355 Q630,340 640,300Z" fill="#1e3a5f" />
              </svg>

              {threatDots.map((dot, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  left: `${dot.x}%`, top: `${dot.y}%`,
                  width: '10px', height: '10px',
                  background: dot.color,
                  borderRadius: '50%',
                  boxShadow: `0 0 14px ${dot.color}`,
                  animation: 'pulse 2s ease-in-out infinite',
                  animationDelay: `${i * 0.5}s`,
                }} />
              ))}

              {/* Zoom controls */}
              <div style={{ position: 'absolute', bottom: '14px', left: '14px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {['+', '−'].map((label) => (
                  <button key={label} style={{
                    width: '30px', height: '30px',
                    background: colors.bgCard,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '6px',
                    color: colors.textSecondary,
                    fontSize: '16px', fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{label}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Risk Score Feed */}
          <div style={{
            ...cardStyle,
            borderColor: colors.red,
            maxHeight: '520px',
            overflowY: 'auto',
          }}>
            <div style={{ marginBottom: '14px' }}>
              <h3 style={{ ...cardTitleStyle, fontSize: '16px', marginBottom: '4px' }}>Live Risk Score Feed</h3>
              <p style={{ fontSize: '12px', color: colors.textMuted }}>Real-time incoming transaction analysis</p>
            </div>

            {riskEvents.map((event) => (
              <div key={event.id} style={{
                padding: '14px 0',
                borderBottom: `1px solid ${colors.border}`,
              }}>
                {/* Severity + ID + Time */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{
                    fontSize: '9px', fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.06em',
                    padding: '3px 7px', borderRadius: '4px',
                    ...getSeverityStyle(event.severity),
                  }}>{event.severity}</span>
                  <span style={{ fontSize: '11px', color: colors.textMuted, fontFamily: 'monospace' }}>
                    ID: #{event.id}
                  </span>
                  <span style={{ fontSize: '11px', color: colors.textMuted, marginLeft: 'auto' }}>{event.time}</span>
                </div>

                {/* Title + Score */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: colors.textPrimary }}>{event.title}</h4>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: getScoreColor(event.score) }}>
                    {event.score}/100
                  </span>
                </div>

                <p style={{ fontSize: '12px', color: colors.textMuted, lineHeight: 1.5, marginBottom: '8px' }}>
                  {event.desc}
                </p>

                {event.actions.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {event.actions.map((action) => (
                      <button key={action} style={{
                        fontSize: '11px', fontWeight: 600,
                        padding: '4px 10px', borderRadius: '6px',
                        background: action === 'Freeze' ? 'transparent' : 'rgba(255,255,255,0.04)',
                        border: action === 'Freeze' ? `1px solid ${colors.border}` : 'none',
                        color: action === 'Freeze' ? colors.textPrimary : colors.textMuted,
                        cursor: 'pointer',
                      }}>{action}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div style={{ textAlign: 'center', paddingTop: '12px' }}>
              <a href="#" style={{
                color: colors.blue, fontSize: '12px',
                textDecoration: 'none', fontWeight: 500,
              }}>View All Events</a>
            </div>
          </div>
        </div>

        {/* ── Bottom Row: Velocity + Distribution ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '20px',
        }}>
          {/* Transaction Velocity */}
          <div style={cardStyle}>
            <h3 style={{ ...cardTitleStyle, marginBottom: '16px' }}>Transaction Velocity</h3>
            <div style={{ height: '190px' }}>
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={velocityData}>
                    <XAxis
                      dataKey="time"
                      tick={{ fill: colors.textMuted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="mobile" fill={colors.blue} radius={[3, 3, 0, 0]} barSize={18} />
                    <Bar dataKey="web" fill={colors.red} radius={[3, 3, 0, 0]} barSize={18} />
                    <Bar dataKey="api" fill={colors.yellow} radius={[3, 3, 0, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Fraud Channel Distribution */}
          <div style={cardStyle}>
            <h3 style={{ ...cardTitleStyle, marginBottom: '16px' }}>Fraud Channel Distribution</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
              <div style={{ width: '150px', height: '150px', position: 'relative' }}>
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={42}
                        outerRadius={68}
                        dataKey="value"
                        stroke="none"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                )}
                <div style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)', textAlign: 'center',
                }}>
                  <div style={{ fontSize: '10px', color: colors.textMuted }}>Total</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: colors.textPrimary }}>100%</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {pieData.map((item) => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                    <span style={{ fontSize: '13px', color: colors.textSecondary }}>{item.name}</span>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: colors.textPrimary, marginLeft: '4px' }}>
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ─────────────────────────── Sub-components ─────────────────────────── */

const cardStyle: React.CSSProperties = {
  background: '#111827',
  border: '1px solid #1e293b',
  borderRadius: '12px',
  padding: '20px',
  transition: 'border-color 0.2s',
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: '15px',
  fontWeight: 600,
  color: '#e2e8f0',
};

interface StatCardProps {
  label: string;
  value: string;
  valueColor?: string;
  changeText: string;
  changeDir: 'up' | 'down';
  changeColor?: string;
  subText: string;
  iconEmoji: string;
  iconBg: string;
  barColor: string;
  bars: number[];
}

function StatCard({
  label, value, valueColor, changeText, changeDir,
  changeColor, subText, iconEmoji, iconBg, barColor, bars,
}: StatCardProps) {
  const defaultChangeColor = changeDir === 'up' ? '#22c55e' : '#ef4444';

  return (
    <div style={{
      background: '#111827',
      border: '1px solid #1e293b',
      borderRadius: '12px',
      padding: '18px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      transition: 'border-color 0.2s',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          fontSize: '11px', fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: '0.08em',
          color: '#64748b',
        }}>{label}</span>
        <div style={{
          width: '34px', height: '34px', borderRadius: '8px',
          background: iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px',
        }}>{iconEmoji}</div>
      </div>

      {/* Value */}
      <div style={{
        fontSize: '32px', fontWeight: 800,
        letterSpacing: '-0.03em',
        color: valueColor || '#e2e8f0',
      }}>{value}</div>

      {/* Change row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{
          fontSize: '12px', fontWeight: 600,
          color: changeColor || defaultChangeColor,
        }}>
          {changeDir === 'up' ? '↗' : '↘'} {changeText}
        </span>
        <span style={{ fontSize: '11px', color: '#64748b' }}>{subText}</span>
      </div>

      {/* Mini bar chart */}
      <div style={{
        display: 'flex', alignItems: 'flex-end',
        gap: '3px', height: '28px', marginTop: '4px',
      }}>
        {bars.map((h, i) => (
          <div key={i} style={{
            flex: 1, height: `${h}%`,
            background: barColor,
            borderRadius: '2px 2px 0 0',
            opacity: 0.55 + (i * 0.04),
            transition: 'height 0.3s ease',
          }} />
        ))}
      </div>
    </div>
  );
}