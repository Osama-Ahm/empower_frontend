'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Clock, Phone, Zap, TrendingUp, Target, Timer, Bell,
  X, ExternalLink, AlertTriangle, Info, ChevronRight,
} from 'lucide-react'
import { KPICard } from '@/components/shared/KPICard'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Chart } from '@/components/shared/Chart'
import {
  myKPISummary, myAnnouncements, myCalls, myAgents, myMonthlyUsage,
} from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatMinutes, formatDuration, formatRelativeTime, formatPct, formatMonthLabel } from '@/lib/format'
import { cn } from '@/lib/utils'

const usageChartData = myMonthlyUsage.map(m => ({
  month: formatMonthLabel(m.month),
  'Minutes Used': m.voiceMinutes,
  'Plan Limit': m.included,
}))

const recentCalls = myCalls.slice(0, 6)

const ANNOUNCEMENT_STYLES: Record<string, string> = {
  maintenance: 'bg-amber-50 border-amber-200',
  feature:     'bg-blue-50 border-blue-200',
  default:     'bg-indigo-50 border-indigo-200',
}

const ANNOUNCEMENT_ICON_STYLES: Record<string, string> = {
  maintenance: 'text-amber-500',
  feature:     'text-blue-500',
  default:     'text-indigo-500',
}

function getAnnouncementVariant(title: string) {
  if (title.toLowerCase().includes('maintenance')) return 'maintenance'
  if (title.toLowerCase().includes('feature') || title.toLowerCase().includes('new')) return 'feature'
  return 'default'
}

export function AppHome() {
  const s = myKPISummary
  const minutesPct = Math.min(100, Math.round((s.minutesThisMonth / s.minutesIncluded) * 100))
  const [dismissed, setDismissed] = useState<string[]>([])
  const visible = myAnnouncements.filter(a => !dismissed.includes(a.id))

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Welcome back, {MOCK_USER.name.split(' ')[0]}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {MOCK_USER.companyName} · {MOCK_USER.plan} Plan · Renews {MOCK_USER.renewalDate}
        </p>
      </div>

      {/* Announcements */}
      {visible.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <Bell size={14} className="text-slate-400" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Announcements</span>
          </div>
          {visible.map(a => {
            const variant = getAnnouncementVariant(a.title)
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex items-start gap-3 px-4 py-3 rounded-xl border text-sm', ANNOUNCEMENT_STYLES[variant])}
              >
                <Info size={15} className={cn('flex-shrink-0 mt-0.5', ANNOUNCEMENT_ICON_STYLES[variant])} />
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 text-xs">{a.title}</p>
                  <p className="text-slate-600 text-xs mt-0.5">{a.body}</p>
                </div>
                <button
                  onClick={() => setDismissed(d => [...d, a.id])}
                  className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors mt-0.5"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <KPICard
          index={0} icon={Clock}
          label="Minutes Used This Month"
          value={formatMinutes(s.minutesThisMonth)}
          delta={`${minutesPct}% of ${formatMinutes(s.minutesIncluded)} included`}
          deltaPositive={minutesPct < 80}
          color="#5B5FEF"
        />
        <KPICard
          index={1} icon={Phone}
          label="Calls This Month"
          value={String(s.callsThisMonth)}
          delta={`+${s.callsDelta}% vs last month`}
          deltaPositive
          color="#00D9A5"
        />
        <KPICard
          index={2} icon={Zap}
          label="Active Agents"
          value={`${s.activeAgents} / ${s.totalAgents}`}
          color="#8B5CF6"
        />
        <KPICard
          index={3} icon={Phone}
          label="Calls Today"
          value={String(s.callsToday)}
          color="#F59E0B"
        />
        <KPICard
          index={4} icon={Target}
          label="Avg. Lead Score"
          value={String(s.avgLeadScore)}
          delta="68 / 100"
          deltaPositive
          color="#00D9A5"
        />
        <KPICard
          index={5} icon={Timer}
          label="Avg. Call Duration"
          value={`${s.avgCallDuration} min`}
          color="#5B5FEF"
        />
      </div>

      {/* Minutes Usage Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">Minute Quota</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {formatMinutes(s.minutesThisMonth)} used of {formatMinutes(s.minutesIncluded)} included
              {s.minutesThisMonth > s.minutesIncluded && (
                <span className="text-amber-600 font-semibold ml-1">
                  · {formatMinutes(s.minutesThisMonth - s.minutesIncluded)} overage
                </span>
              )}
            </p>
          </div>
          <span className={cn(
            'text-sm font-black',
            minutesPct >= 90 ? 'text-red-600' : minutesPct >= 75 ? 'text-amber-600' : 'text-emerald-600'
          )}>
            {minutesPct}%
          </span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${minutesPct}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={cn(
              'h-full rounded-full',
              minutesPct >= 90 ? 'bg-red-500' : minutesPct >= 75 ? 'bg-amber-500' : 'bg-[#5B5FEF]'
            )}
          />
        </div>
        {minutesPct >= 75 && (
          <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
            <AlertTriangle size={12} />
            {minutesPct >= 90
              ? 'You\'re nearly out of minutes — overage charges apply at $0.14/min.'
              : 'Approaching your monthly limit. Consider upgrading for more included minutes.'}
            <Link href="/app/usage" className="underline font-semibold ml-1">View usage</Link>
          </p>
        )}
      </div>

      {/* Chart + Recent Calls */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Usage Chart */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-800 mb-1">Monthly Minutes — Last 12 Months</p>
          <p className="text-xs text-slate-400 mb-4">Bars above the plan limit line incur overage charges</p>
          <Chart
            type="bar-multi"
            data={usageChartData}
            xKey="month"
            dataKeys={[
              { key: 'Minutes Used', label: 'Minutes Used', color: '#5B5FEF' },
              { key: 'Plan Limit', label: 'Plan Limit', color: '#E2E8F0' },
            ]}
            height={240}
            formatY={v => `${(v / 1000).toFixed(1)}k`}
          />
        </div>

        {/* Recent Calls */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
            <span className="text-sm font-semibold text-slate-800">Recent Calls</span>
            <Link href="/app/calls" className="text-xs text-[#5B5FEF] font-semibold hover:underline flex items-center gap-0.5">
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="flex-1 divide-y divide-slate-50">
            {recentCalls.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-slate-400">No calls recorded yet</div>
            ) : recentCalls.map(call => (
              <div key={call.id} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <StatusBadge status={call.direction} className="text-[10px] px-1.5 py-0" />
                    <span className="text-xs text-slate-500 font-mono truncate">{call.fromNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{call.agentName}</span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs text-slate-400">{formatDuration(call.duration)}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <StatusBadge status={call.sentiment} className="text-[10px] px-1.5 py-0 mb-1" />
                  <p className="text-[10px] text-slate-400">{formatRelativeTime(call.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Agents Quick View */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <span className="text-sm font-semibold text-slate-800">My Agents</span>
          <Link href="/app/agents" className="text-xs text-[#5B5FEF] font-semibold hover:underline flex items-center gap-0.5">
            Manage <ChevronRight size={12} />
          </Link>
        </div>
        <div className="divide-y divide-slate-50">
          {myAgents.map(agent => (
            <div key={agent.id} className="flex items-center gap-4 px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <Zap size={14} className="text-[#5B5FEF]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{agent.name}</p>
                <p className="text-xs text-slate-400 font-mono">{agent.phoneNumber}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <StatusBadge status={agent.status} className="mb-1" />
                <p className="text-xs text-slate-400">{agent.callsToday} calls today</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
