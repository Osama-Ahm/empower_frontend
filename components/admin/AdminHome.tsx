'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { DollarSign, Users, UserPlus, Clock, TrendingUp, Building2, AlertCircle, AlertTriangle, X, ExternalLink } from 'lucide-react'
import { KPICard } from '@/components/shared/KPICard'
import { Chart } from '@/components/shared/Chart'
import { mockKPISummary, mockMonthlyMetrics, mockActivityFeed, mockAlerts } from '@/lib/mock-data'
import { formatDollars, formatNumber, formatMinutes, formatPct, formatRelativeTime, formatMonthLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { ActivityEvent } from '@/types/admin'

const ACTIVITY_COLORS: Record<string, string> = {
  signup:         'bg-emerald-500',
  upgrade:        'bg-blue-500',
  error:          'bg-red-500',
  'payment-failed':'bg-amber-500',
  'payment-success':'bg-emerald-500',
  addon:          'bg-violet-500',
}

function ActivityRow({ event }: { event: ActivityEvent }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-start gap-3 py-2.5 px-3 rounded-lg hover:bg-slate-50 transition-colors group"
    >
      <span className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', ACTIVITY_COLORS[event.type] ?? 'bg-slate-400')} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-700 leading-snug">{event.description}</p>
        <p className="text-xs text-slate-400 mt-0.5">{formatRelativeTime(event.timestamp)}</p>
      </div>
      {event.link && (
        <Link href={event.link} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <ExternalLink size={13} className="text-[#5B5FEF]" />
        </Link>
      )}
    </motion.div>
  )
}

const chartData = mockMonthlyMetrics.map(m => ({
  month: formatMonthLabel(m.month),
  Revenue: m.revenue,
  'Vendor Cost': m.vendorCost,
}))

const ALERT_ICONS = { warning: AlertTriangle, danger: AlertCircle }
const ALERT_STYLES = {
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  danger:  'bg-red-50 border-red-200 text-red-800',
}
const ALERT_ICON_STYLES = { warning: 'text-amber-500', danger: 'text-red-500' }

export function AdminHome() {
  const s = mockKPISummary
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])
  const visibleAlerts = mockAlerts.filter(a => !dismissedAlerts.includes(a.id))

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Platform Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Real-time metrics across all customers and usage</p>
      </div>

      {/* Alerts */}
      {visibleAlerts.length > 0 && (
        <div className="space-y-2">
          {visibleAlerts.map(alert => {
            const Icon = ALERT_ICONS[alert.severity]
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl border text-sm', ALERT_STYLES[alert.severity])}
              >
                <Icon size={16} className={cn('flex-shrink-0', ALERT_ICON_STYLES[alert.severity])} />
                <span className="flex-1">{alert.message}</span>
                {alert.link && (
                  <Link href={alert.link} className="font-semibold underline underline-offset-2 hover:no-underline whitespace-nowrap text-xs">
                    {alert.linkLabel}
                  </Link>
                )}
                <button onClick={() => setDismissedAlerts(d => [...d, alert.id])} className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <X size={14} />
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <KPICard index={0} icon={DollarSign} label="Monthly Recurring Revenue" value={formatDollars(s.mrr)} delta={`+${s.mrrDelta}% vs last month`} deltaPositive color="#5B5FEF" />
        <KPICard index={1} icon={Building2} label="Retell.ai Monthly Cost" value={formatDollars(s.retellCost)} delta={`+${s.retellCostDelta}% vs last month`} deltaPositive={false} color="#F97316" />
        <KPICard index={2} icon={Clock} label="Minutes Consumed (Month)" value={formatMinutes(s.minutesThisMonth)} delta={`+${s.minutesDeltaPct}% vs last month`} deltaPositive color="#F59E0B" />
        <KPICard index={3} icon={Users} label="Total Active Customers" value={formatNumber(s.activeCustomers)} delta={`+${s.activeCustomersDelta} new this week`} deltaPositive color="#00D9A5" />
        <KPICard index={4} icon={UserPlus} label="New Signups (This Week)" value={String(s.newSignupsThisWeek)} delta={`+${s.newSignupsDeltaPct}% vs last week`} deltaPositive color="#8B5CF6" />
        <KPICard index={5} icon={TrendingUp} label="Platform Margin" value={formatPct(s.platformMarginPct)} delta={`+${s.platformMarginDelta}% Retell rate improvement`} deltaPositive color="#00D9A5" />




      </div>

      {/* Charts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-1">Revenue vs. Vendor Cost</p>
          <p className="text-xs text-slate-400 mb-4">Last 12 months — gap between bars is platform margin</p>
          <Chart
            type="bar-multi"
            data={chartData}
            xKey="month"
            dataKeys={[
              { key: 'Revenue', label: 'Revenue', color: '#5B5FEF' },
              { key: 'Vendor Cost', label: 'Vendor Cost', color: '#00D9A5' },
            ]}
            height={260}
            formatY={v => `$${(v / 1000).toFixed(0)}k`}
            formatTooltip={(v, name) => [formatDollars(v as number), name]}
          />
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3.5 border-b border-slate-100">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-semibold text-slate-800">Live Activity</span>
            <span className="text-xs text-emerald-600 font-medium ml-1">Live</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 max-h-[320px]">
            {mockActivityFeed.map(event => (
              <ActivityRow key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
