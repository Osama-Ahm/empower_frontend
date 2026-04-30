'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Megaphone, Target, Users, Phone, TrendingUp, Calendar } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myCampaigns } from '@/lib/mock-user-data'
import type { Campaign } from '@/types/app'
import { formatDate, formatRelativeTime, formatPct } from '@/lib/format'
import { cn } from '@/lib/utils'

const STATUS_FILTERS = ['All', 'active', 'scheduled', 'paused', 'completed', 'draft'] as const

function CampaignProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] text-slate-400 tabular-nums w-8 text-right">{Math.round(pct)}%</span>
    </div>
  )
}

export function OutboundCampaigns() {
  const [filter, setFilter] = useState<typeof STATUS_FILTERS[number]>('All')

  const filtered = myCampaigns.filter(c => filter === 'All' || c.status === filter)

  const activeCampaigns = myCampaigns.filter(c => c.status === 'active')
  const totalContacted = myCampaigns.reduce((acc, c) => acc + c.contactedCount, 0)
  const totalConverted = myCampaigns.reduce((acc, c) => acc + c.convertedCount, 0)

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Outbound Campaigns</h1>
          <p className="text-sm text-slate-500 mt-1">AI-powered outbound calling campaigns for lead nurture and outreach</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-indigo-600 transition-colors">
          <Plus size={15} />
          New Campaign
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Active Campaigns', value: activeCampaigns.length, icon: Megaphone, color: '#5B5FEF', bg: 'bg-indigo-50' },
          { label: 'Total Contacted', value: totalContacted, icon: Phone, color: '#00D9A5', bg: 'bg-emerald-50' },
          { label: 'Total Converted', value: totalConverted, icon: TrendingUp, color: '#8B5CF6', bg: 'bg-violet-50' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-3"
          >
            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', s.bg)}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-xl font-black text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Status Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
        <div className="flex gap-1 flex-wrap">
          {STATUS_FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize',
                filter === f ? 'bg-[#5B5FEF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Campaign Cards */}
      <div className="space-y-4">
        {filtered.map((campaign, i) => {
          const connectionRate = campaign.contactedCount > 0
            ? (campaign.connectedCount / campaign.contactedCount) * 100
            : 0
          const conversionRate = campaign.connectedCount > 0
            ? (campaign.convertedCount / campaign.connectedCount) * 100
            : 0

          return (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p className="text-sm font-bold text-slate-800">{campaign.name}</p>
                    <StatusBadge status={campaign.status} />
                  </div>
                  {campaign.description && (
                    <p className="text-xs text-slate-500 mt-1">{campaign.description}</p>
                  )}
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Users size={11} />
                      Agent: <span className="text-slate-600 font-medium ml-0.5">{campaign.agentName}</span>
                    </span>
                    {campaign.scheduledAt && (
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {campaign.status === 'completed'
                          ? `Completed ${formatRelativeTime(campaign.completedAt!)}`
                          : campaign.status === 'scheduled'
                            ? `Starts ${formatDate(campaign.scheduledAt)}`
                            : `Started ${formatRelativeTime(campaign.scheduledAt)}`}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {campaign.status === 'active' && (
                    <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-colors">
                      Pause
                    </button>
                  )}
                  {campaign.status === 'paused' && (
                    <button className="px-3 py-1.5 rounded-lg bg-[#5B5FEF] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors">
                      Resume
                    </button>
                  )}
                  {campaign.status === 'draft' && (
                    <button className="px-3 py-1.5 rounded-lg bg-[#5B5FEF] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors">
                      Launch
                    </button>
                  )}
                </div>
              </div>

              {/* Progress */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 p-4 bg-slate-50 rounded-lg">
                <Stat label="Targeted" value={campaign.targetCount} icon={Target} />
                <Stat label="Contacted" value={campaign.contactedCount} icon={Phone} />
                <Stat label="Connected" value={campaign.connectedCount} icon={Users} />
                <Stat label="Converted" value={campaign.convertedCount} icon={TrendingUp} />
              </div>

              {campaign.targetCount > 0 && (
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>Outreach progress</span>
                      <span>{campaign.contactedCount} / {campaign.targetCount}</span>
                    </div>
                    <CampaignProgressBar value={campaign.contactedCount} max={campaign.targetCount} color="#5B5FEF" />
                  </div>
                  {campaign.contactedCount > 0 && (
                    <div>
                      <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                        <span>Connection rate</span>
                        <span>{formatPct(connectionRate)}</span>
                      </div>
                      <CampaignProgressBar value={campaign.connectedCount} max={campaign.contactedCount} color="#00D9A5" />
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )
        })}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-sm text-slate-400">
            No campaigns match this filter.
          </div>
        )}
      </div>
    </div>
  )
}

function Stat({ label, value, icon: Icon }: { label: string; value: number; icon: React.ComponentType<{ size?: number; className?: string }> }) {
  return (
    <div className="text-center">
      <Icon size={14} className="text-slate-400 mx-auto mb-1" />
      <p className="text-lg font-black text-slate-800">{value}</p>
      <p className="text-[10px] text-slate-400 uppercase tracking-wide">{label}</p>
    </div>
  )
}
