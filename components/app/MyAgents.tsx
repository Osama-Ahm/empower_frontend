'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Plus, Pause, Play, Globe, Phone, AlertCircle } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myAgents } from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatRelativeTime, formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const STATUS_FILTERS = ['All', 'active', 'paused', 'archived'] as const

export function MyAgents() {
  const [statusFilter, setStatusFilter] = useState<'All' | 'active' | 'paused' | 'archived'>('All')
  const atLimit = myAgents.filter(a => a.status !== 'archived').length >= MOCK_USER.maxAgents

  const filtered = myAgents.filter(a =>
    statusFilter === 'All' || a.status === statusFilter
  )

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            My Agents
            <span className="ml-2 text-lg font-semibold text-slate-400">({filtered.length})</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {myAgents.filter(a => a.status !== 'archived').length} of {MOCK_USER.maxAgents} agent slots used on your {MOCK_USER.plan} plan
          </p>
        </div>
        <button
          disabled={atLimit}
          title={atLimit ? `You've reached the ${MOCK_USER.maxAgents}-agent limit on your ${MOCK_USER.plan} plan` : 'Create a new agent'}
          className={cn(
            'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
            atLimit
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-[#5B5FEF] text-white hover:bg-indigo-600'
          )}
        >
          <Plus size={15} />
          New Agent
        </button>
      </div>

      {atLimit && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-amber-200 bg-amber-50 text-sm text-amber-800">
          <AlertCircle size={15} className="text-amber-500 flex-shrink-0" />
          <span>You've reached the {MOCK_USER.maxAgents}-agent limit on the {MOCK_USER.plan} plan. Upgrade to Scale to add unlimited agents.</span>
        </div>
      )}

      {/* Status Filter */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
        <div className="flex gap-1">
          {STATUS_FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize',
                statusFilter === f
                  ? 'bg-[#5B5FEF] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((agent, i) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Agent Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                  <Zap size={18} className="text-[#5B5FEF]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 leading-tight">{agent.name}</p>
                  <StatusBadge status={agent.status} className="mt-1" />
                </div>
              </div>
              <button
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                title={agent.status === 'active' ? 'Pause agent' : 'Activate agent'}
              >
                {agent.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>

            {/* Details */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Phone size={12} className="text-slate-400 flex-shrink-0" />
                <span className="font-mono">{agent.phoneNumber}</span>
              </div>
              {agent.language && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Globe size={12} className="text-slate-400 flex-shrink-0" />
                  <span>{agent.language}</span>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">Today</p>
                <p className="text-lg font-black text-slate-800">{agent.callsToday}</p>
                <p className="text-[10px] text-slate-400">calls</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">Total</p>
                <p className="text-lg font-black text-slate-800">{formatNumber(agent.callsTotal)}</p>
                <p className="text-[10px] text-slate-400">all time</p>
              </div>
            </div>

            {/* Footer */}
            <p className="text-[10px] text-slate-400 mt-3">
              Last active {formatRelativeTime(agent.lastActive)}
            </p>
          </motion.div>
        ))}

        {/* Empty placeholder slots */}
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-sm text-slate-400">
            No agents match this filter.
          </div>
        )}
      </div>
    </div>
  )
}
