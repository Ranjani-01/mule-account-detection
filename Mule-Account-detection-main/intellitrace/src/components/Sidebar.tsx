'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  variant?: 'dashboard' | 'alerts';
}

export default function Sidebar({ variant = 'dashboard' }: SidebarProps) {
  const pathname = usePathname();

  const dashboardNav = [
    { href: '/', label: 'Dashboard', icon: '⊞', badge: null },
    { href: '/alerts', label: 'Investigations', icon: '⚡', badge: '12' },
    { href: '/graph', label: 'Link Analysis', icon: '⛓', badge: null },
    { href: '/graph', label: 'Network Graph', icon: '⤧', badge: null },
  ];

  const configNav = [
    { href: '#', label: 'Rules Engine', icon: '☰', badge: null },
    { href: '#', label: 'Settings', icon: '⚙', badge: null },
  ];

  const alertsNav = [
    { href: '/', label: 'Dashboard', icon: '⊞', badge: null },
    { href: '/alerts', label: 'Alerts & Investigations', icon: '⚡', badge: null },
    { href: '/graph', label: 'Network Graph', icon: '⤧', badge: null },
    { href: '/analytics', label: 'Reports', icon: '📊', badge: null },
    { href: '#', label: 'Settings', icon: '⚙', badge: null },
  ];

  const navItems = variant === 'alerts' ? alertsNav : dashboardNav;
  const userName = variant === 'alerts' ? 'Fraud Admin' : 'Alex Morgan';
  const userRole = variant === 'alerts' ? '' : 'Security Admin';
  const btnLabel = variant === 'alerts' ? '+ New Investigation' : '+ New Report';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="3" fill="white" />
            <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5" fill="none" />
            <circle cx="8" cy="8" r="7.5" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
        <div className="logo-text">
          <h2>IntelliTrace</h2>
          <p>{variant === 'alerts' ? 'Fraud Admin' : 'Enterprise Guard'}</p>
        </div>
      </div>

      {variant === 'dashboard' && (
        <div className="sidebar-section-label">MONITOR</div>
      )}

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`sidebar-nav-item ${pathname === item.href ? 'active' : ''}`}
          >
            <span style={{ fontSize: '16px', width: '20px', textAlign: 'center' }}>{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && <span className="badge">{item.badge}</span>}
          </Link>
        ))}
      </nav>

      {variant === 'dashboard' && (
        <>
          <div className="sidebar-section-label">CONFIG</div>
          <nav className="sidebar-nav">
            {configNav.map((item) => (
              <Link key={item.label} href={item.href} className="sidebar-nav-item">
                <span style={{ fontSize: '16px', width: '20px', textAlign: 'center' }}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </>
      )}

      <div className="sidebar-bottom">
        <button className="sidebar-btn">
          {btnLabel}
        </button>
        <div className="sidebar-user">
          <div className="avatar">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="user-info">
            <h4>{userName}</h4>
            {userRole && <p>{userRole}</p>}
          </div>
          {variant === 'dashboard' && (
            <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', cursor: 'pointer' }}>↗</span>
          )}
        </div>
      </div>

      {variant === 'alerts' && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-color)' }}>
          <Link href="#" className="sidebar-nav-item" style={{ padding: '8px 0' }}>
            <span style={{ fontSize: '16px' }}>🚪</span>
            <span>Sign Out</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
