'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home, Users, Zap, Phone, BarChart3, Package, Tag, Building2, Link2,
  Bell, MessageSquare, FileText, Flag, Shield, Settings, LogOut,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { MOCK_ADMIN } from '@/lib/auth'

const NAV_ITEMS = [
  { label: 'Overview',        icon: Home,         href: '/admin' },
  { label: 'Customers',       icon: Users,        href: '/admin/customers' },
  { label: 'Agents',          icon: Zap,          href: '/admin/agents' },
  { label: 'Calls',           icon: Phone,        href: '/admin/calls' },
  { label: 'Usage & Billing', icon: BarChart3,     href: '/admin/usage' },
  { label: 'Plans & Add-ons', icon: Package,       href: '/admin/plans' },
  { label: 'Coupons',         icon: Tag,           href: '/admin/coupons' },
  { label: 'Vendor Accounts', icon: Building2,     href: '/admin/vendors' },
  { label: 'Integrations',    icon: Link2,         href: '/admin/integrations' },
  { label: 'Announcements',   icon: Bell,          href: '/admin/announcements' },
  { label: 'Support Tickets', icon: MessageSquare, href: '/admin/support' },
  { label: 'Audit Log',       icon: FileText,      href: '/admin/audit' },
  { label: 'Feature Flags',   icon: Flag,          href: '/admin/flags' },
  { label: 'Admin Users',     icon: Shield,        href: '/admin/users' },
  { label: 'Settings',        icon: Settings,      href: '/admin/settings' },
]

const ROLE_COLORS: Record<string, string> = {
  'Super Admin': 'bg-violet-100 text-violet-700',
  'Ops':         'bg-blue-100 text-blue-700',
  'Support':     'bg-emerald-100 text-emerald-700',
  'Read-Only':   'bg-slate-100 text-slate-600',
}

export function AdminSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href)

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-white border-r border-slate-200 transition-all duration-300 flex-shrink-0 z-30',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={cn('flex items-center gap-3 px-4 py-4 border-b border-slate-100', collapsed && 'justify-center px-0')}>
        <div className="w-8 h-8 rounded-lg bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center flex-shrink-0">
          <span className="text-white font-black text-xs">E</span>
        </div>
        {!collapsed && (
          <div>
            <p className="text-xs font-black text-slate-900 leading-none tracking-tight">EMPOWER AI 365</p>
            <p className="text-[9px] text-slate-400 tracking-widest uppercase mt-0.5">Admin Console</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV_ITEMS.map(item => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                'group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                collapsed && 'justify-center px-0 py-3',
                active
                  ? 'bg-indigo-50 text-[#5B5FEF] border-l-2 border-[#5B5FEF] rounded-l-none pl-[10px]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon size={18} className={cn('flex-shrink-0', active ? 'text-[#5B5FEF]' : 'text-slate-400 group-hover:text-slate-600')} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="mx-auto mb-2 flex items-center justify-center w-7 h-7 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* User */}
      <div className={cn('border-t border-slate-100 p-3', collapsed ? 'flex justify-center' : '')}>
        {collapsed ? (
          <div className="w-8 h-8 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center text-white font-bold text-xs">
            {MOCK_ADMIN.name.charAt(0)}
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
              {MOCK_ADMIN.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate">{MOCK_ADMIN.name}</p>
              <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full', ROLE_COLORS[MOCK_ADMIN.role] ?? 'bg-slate-100 text-slate-500')}>
                {MOCK_ADMIN.role}
              </span>
            </div>
            <button title="Logout" className="text-slate-300 hover:text-slate-600 transition-colors flex-shrink-0">
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
