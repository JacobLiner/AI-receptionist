'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useCallback } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  Phone,
  CalendarDays,
  BarChart3,
  Users,
  Bot,
  CreditCard,
  ShieldCheck,
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Settings,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number | string;
  badgeVariant?: 'blue' | 'green' | 'red';
}

/* ─────────────────────────────────────────────
   Navigation config
───────────────────────────────────────────── */
const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Live Chat',
    href: '/live-chat',
    icon: MessageSquare,
    badge: 5,
    badgeVariant: 'green',
  },
  {
    label: 'Call Center',
    href: '/call-center',
    icon: Phone,
    badge: 2,
    badgeVariant: 'blue',
  },
  {
    label: 'Appointments',
    href: '/appointments',
    icon: CalendarDays,
    badge: 'new',
    badgeVariant: 'green',
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
  },
  {
    label: 'CRM',
    href: '/crm',
    icon: Users,
    badge: 12,
    badgeVariant: 'blue',
  },
  {
    label: 'AI Settings',
    href: '/ai-settings',
    icon: Bot,
  },
  {
    label: 'Billing',
    href: '/billing',
    icon: CreditCard,
  },
  {
    label: 'Admin',
    href: '/admin',
    icon: ShieldCheck,
  },
];

/* ─────────────────────────────────────────────
   Badge variant styles
───────────────────────────────────────────── */
const badgeStyles = {
  blue:  'bg-blue-500/20 text-blue-400 border-blue-500/30',
  green: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  red:   'bg-red-500/20 text-red-400 border-red-500/30',
};

/* ─────────────────────────────────────────────
   NX Hexagon Logo
───────────────────────────────────────────── */
function NexaLogo({ collapsed }: { collapsed: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
      {/* Hexagon SVG icon */}
      <div className="relative flex-shrink-0">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_8px_rgba(0,102,255,0.7)]"
        >
          {/* Hexagon shape */}
          <polygon
            points="18,2 32,10 32,26 18,34 4,26 4,10"
            fill="url(#hexGrad)"
            stroke="url(#hexStroke)"
            strokeWidth="0.75"
          />
          {/* Inner glow */}
          <polygon
            points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5"
            fill="url(#hexInner)"
            opacity="0.4"
          />
          {/* NX text */}
          <text
            x="18"
            y="22.5"
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.5"
          >
            NX
          </text>

          <defs>
            <linearGradient id="hexGrad" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%"   stopColor="#0066ff" />
              <stop offset="100%" stopColor="#0033aa" />
            </linearGradient>
            <linearGradient id="hexStroke" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%"   stopColor="#4d94ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00ff88" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="hexInner" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Wordmark */}
      {!collapsed && (
        <div className="animate-fade-in">
          <span className="font-display text-lg font-700 tracking-widest gradient-text">
            NEXACORP
          </span>
          <div className="text-[10px] font-medium tracking-[0.2em] text-[#8888aa] uppercase -mt-0.5">
            AI Platform
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Nav Item
───────────────────────────────────────────── */
interface NavItemProps {
  item: NavItem;
  isActive: boolean;
  collapsed: boolean;
}

function NavItemRow({ item, isActive, collapsed }: NavItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`
        group relative flex items-center gap-3 rounded-xl px-3 py-2.5
        transition-all duration-200 cursor-pointer select-none
        ${collapsed ? 'justify-center px-2' : ''}
        ${isActive
          ? 'bg-blue-600/15 border border-blue-500/30 text-white shadow-[0_0_12px_rgba(0,102,255,0.15)]'
          : 'border border-transparent text-[#8888aa] hover:text-white hover:bg-white/5 hover:border-white/8'
        }
      `}
      title={collapsed ? item.label : undefined}
    >
      {/* Active left accent bar */}
      {isActive && (
        <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r bg-blue-400 shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
      )}

      {/* Icon */}
      <span
        className={`flex-shrink-0 transition-colors duration-200 ${
          isActive
            ? 'text-blue-400 drop-shadow-[0_0_6px_rgba(0,102,255,0.7)]'
            : 'group-hover:text-white'
        }`}
      >
        <Icon size={18} strokeWidth={isActive ? 2 : 1.75} />
      </span>

      {/* Label */}
      {!collapsed && (
        <span className="flex-1 text-sm font-medium truncate">{item.label}</span>
      )}

      {/* Badge */}
      {!collapsed && item.badge !== undefined && (
        <span
          className={`
            flex-shrink-0 rounded-full border px-1.5 py-0 text-[10px] font-semibold leading-5
            ${badgeStyles[item.badgeVariant ?? 'blue']}
          `}
        >
          {item.badge}
        </span>
      )}

      {/* Collapsed badge dot */}
      {collapsed && item.badge !== undefined && (
        <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_4px_rgba(0,102,255,0.8)]" />
      )}

      {/* Collapsed tooltip */}
      {collapsed && (
        <span className="
          pointer-events-none absolute left-full ml-3 z-50
          whitespace-nowrap rounded-lg border border-[#1a1a2e]
          bg-[#0f0f1a] px-3 py-1.5 text-sm text-white
          opacity-0 shadow-xl transition-all duration-150
          group-hover:opacity-100 group-hover:translate-x-0 translate-x-1
        ">
          {item.label}
          {item.badge !== undefined && (
            <span className={`ml-2 rounded-full border px-1.5 text-[10px] font-semibold ${badgeStyles[item.badgeVariant ?? 'blue']}`}>
              {item.badge}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

/* ─────────────────────────────────────────────
   User Avatar Section
───────────────────────────────────────────── */
function UserSection({ collapsed }: { collapsed: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
      {/* Avatar with status dot */}
      <div className="relative flex-shrink-0">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_0_10px_rgba(0,102,255,0.35)]">
          <span className="text-xs font-bold text-white select-none">JD</span>
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0a0a0f] status-online" />
      </div>

      {!collapsed && (
        <div className="min-w-0 flex-1 animate-fade-in">
          <p className="truncate text-sm font-semibold text-white leading-tight">Jane Doe</p>
          <p className="truncate text-[11px] text-[#8888aa] leading-tight">Admin · jane@nexacorp.ai</p>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Sidebar Component
───────────────────────────────────────────── */
export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [notifCount] = useState(3);

  const toggle = useCallback(() => setCollapsed(prev => !prev), []);

  const sidebarWidth = collapsed ? 'w-[68px]' : 'w-[240px]';

  return (
    <aside
      className={`
        ${sidebarWidth}
        relative flex flex-col
        bg-[#0a0a0f] border-r border-[#1a1a2e]
        transition-all duration-300 ease-in-out
        min-h-screen flex-shrink-0
        overflow-hidden
      `}
    >
      {/* ── Top glow accent line ── */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* ── Logo area ── */}
      <div className={`flex items-center px-4 py-5 ${collapsed ? 'justify-center px-3' : 'justify-between'}`}>
        <NexaLogo collapsed={collapsed} />
      </div>

      {/* ── Divider ── */}
      <div className="mx-3 mb-4 h-px bg-gradient-to-r from-transparent via-[#1a1a2e] to-transparent" />

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2 no-scrollbar">
        <div className="space-y-0.5">
          {/* Main nav label */}
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8888aa]">
              Main Menu
            </p>
          )}

          {navItems.slice(0, 6).map((item) => (
            <NavItemRow
              key={item.href}
              item={item}
              isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
              collapsed={collapsed}
            />
          ))}

          {/* Settings section divider */}
          <div className="my-3 mx-1 h-px bg-gradient-to-r from-transparent via-[#1a1a2e] to-transparent" />

          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8888aa]">
              Settings
            </p>
          )}

          {navItems.slice(6).map((item) => (
            <NavItemRow
              key={item.href}
              item={item}
              isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
              collapsed={collapsed}
            />
          ))}
        </div>
      </nav>

      {/* ── Bottom section ── */}
      <div className="border-t border-[#1a1a2e] p-3 space-y-2">
        {/* User info */}
        <div className={`rounded-xl border border-[#1a1a2e] bg-[#0f0f1a] p-2.5 ${collapsed ? 'flex justify-center' : ''}`}>
          <UserSection collapsed={collapsed} />
        </div>

        {/* Action buttons row */}
        <div className={`flex gap-2 ${collapsed ? 'flex-col items-center' : ''}`}>
          {/* Notifications */}
          <button
            className="group relative flex h-9 flex-1 items-center justify-center gap-2 rounded-xl border border-[#1a1a2e] bg-[#0f0f1a] text-[#8888aa] transition-all duration-150 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={16} strokeWidth={1.75} />
            {!collapsed && <span className="text-xs font-medium">Alerts</span>}
            {notifCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[9px] font-bold text-white shadow-[0_0_6px_rgba(0,102,255,0.7)]">
                {notifCount}
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            className="group flex h-9 flex-1 items-center justify-center gap-2 rounded-xl border border-[#1a1a2e] bg-[#0f0f1a] text-[#8888aa] transition-all duration-150 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut size={16} strokeWidth={1.75} />
            {!collapsed && <span className="text-xs font-medium">Sign Out</span>}
          </button>
        </div>
      </div>

      {/* ── Collapse toggle ── */}
      <button
        onClick={toggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="
          absolute -right-3 top-[72px] z-10
          flex h-6 w-6 items-center justify-center
          rounded-full border border-[#1a1a2e]
          bg-[#0a0a0f] text-[#8888aa]
          shadow-[0_0_12px_rgba(0,0,0,0.8)]
          transition-all duration-200
          hover:border-blue-500/40 hover:text-blue-400
          hover:shadow-[0_0_8px_rgba(0,102,255,0.3)]
        "
      >
        {collapsed
          ? <ChevronRight size={12} strokeWidth={2} />
          : <ChevronLeft  size={12} strokeWidth={2} />
        }
      </button>

      {/* ── Bottom glow ── */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
    </aside>
  );
}
