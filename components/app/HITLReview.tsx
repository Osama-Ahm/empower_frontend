'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Clock, Phone, ChevronDown, ChevronUp, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myHITLItems } from '@/lib/mock-user-data'
import type { HITLItem } from '@/types/app'
import { formatDuration, formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/utils'

const STATUS_FILTERS = ['All', 'pending', 'approved', 'rejected'] as const

export function HITLReview() {
  const [filter, setFilter] = useState<typeof STATUS_FILTERS[number]>('All')
  const [items, setItems] = useState(myHITLItems)
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = items.filter(i => filter === 'All' || i.status === filter)
  const pending = items.filter(i => i.status === 'pending').length

  const handleApprove = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'approved' as const } : i))
  }

  const handleReject = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'rejected' as const } : i))
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black text-slate-900">HITL Review</h1>
          {pending > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
              {pending} pending
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Review AI-flagged calls that need human judgement before being processed
        </p>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 px-4 py-3 rounded-xl border border-blue-200 bg-blue-50">
        <Eye size={15} className="text-blue-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-blue-800">
          Your AI agents flag calls when confidence drops below threshold, a caller requests a human,
          or a compliance-sensitive phrase is detected. Review and approve or reject each flagged call.
        </p>
      </div>

      {/* Status Filters */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
        <div className="flex gap-1">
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

      {/* Items */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ delay: i * 0.04 }}
              className={cn(
                'bg-white rounded-xl border shadow-sm overflow-hidden',
                item.status === 'pending' ? 'border-amber-200' : 'border-slate-200'
              )}
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Top row */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={item.status} />
                      <StatusBadge status={item.sentiment} />
                      <span className={cn(
                        'inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full',
                        item.leadScore >= 70 ? 'bg-emerald-50 text-emerald-700' :
                        item.leadScore >= 40 ? 'bg-amber-50 text-amber-700' :
                        'bg-red-50 text-red-700'
                      )}>
                        Score {item.leadScore}
                      </span>
                    </div>

                    {/* Flag reason */}
                    <div className="flex items-start gap-2 mt-2">
                      <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs font-semibold text-slate-700">{item.flagReason}</p>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Eye size={11} />
                        {item.agentName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={11} />
                        {item.callerNumber}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {formatDuration(item.duration)}
                      </span>
                      <span>{formatRelativeTime(item.flaggedAt)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  {item.status === 'pending' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleApprove(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                      >
                        <CheckCircle size={13} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100 transition-colors"
                      >
                        <XCircle size={13} />
                        Reject
                      </button>
                    </div>
                  )}
                  {item.status !== 'pending' && (
                    <div className="flex-shrink-0">
                      {item.status === 'approved'
                        ? <CheckCircle size={18} className="text-emerald-500" />
                        : <XCircle size={18} className="text-red-400" />}
                    </div>
                  )}
                </div>

                {/* Expand transcript */}
                <button
                  onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                  className="flex items-center gap-1 mt-3 text-xs text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {expanded === item.id ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  {expanded === item.id ? 'Hide transcript' : 'Show transcript snippet'}
                </button>
              </div>

              <AnimatePresence>
                {expanded === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4">
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                        <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide mb-2">Flagged Transcript Excerpt</p>
                        <p className="text-xs text-slate-600 leading-relaxed italic">{item.transcriptSnippet}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <CheckCircle size={32} className="text-emerald-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-600">All caught up!</p>
            <p className="text-xs text-slate-400 mt-1">No flagged calls match this filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}
