'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface TopbarProps {
  navItems: { href: string; label: string }[];
  searchPlaceholder?: string;
  userInitials?: string;
}

export default function Topbar({ navItems, searchPlaceholder = 'Search...', userInitials = 'JD' }: TopbarProps) {
  const pathname = usePathname();

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="topbar-logo">
          <div className="logo-icon">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" fill="white" />
              <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
          <h2>IntelliTrace</h2>
        </div>
        <div className="topbar-search">
          <span style={{ color: 'var(--text-muted)' }}>🔍</span>
          <input type="text" placeholder={searchPlaceholder} />
        </div>
      </div>

      <div className="topbar-nav">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={pathname === item.href ? 'active' : ''}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="topbar-right">
        <div className="notification-bell">🔔</div>
        <div className="user-avatar">{userInitials}</div>
      </div>
    </div>
  );
}
