'use client'

import { motion } from 'framer-motion'
import { BookOpen, FileText, Zap, AlertCircle, Loader2 } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myKnowledgeBases } from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatRelativeTime, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

function formatSize(kb: number) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`
  return `${kb} KB`
}

const STATUS_ICON: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  active:     BookOpen,
  processing: Loader2,
  error:      AlertCircle,
}

const STATUS_ICON_COLOR: Record<string, string> = {
  active:     'text-emerald-500',
  processing: 'text-blue-500 animate-spin',
  error:      'text-red-500',
}

export function KnowledgeBases() {
  const kbsUsed = myKnowledgeBases.length
  const kbsMax = MOCK_USER.maxKnowledgeBases

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Knowledge Bases</h1>
        <p className="text-sm text-slate-500 mt-1">
          Documents and resources your agents use to answer questions accurately
        </p>
      </div>

      {/* Quota Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-600">
            Knowledge base slots: {kbsUsed} / {kbsMax === -1 ? 'Unlimited' : kbsMax}
          </p>
          <span className="text-xs text-slate-400">{MOCK_USER.plan} plan</span>
        </div>
        {kbsMax !== -1 && (
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#5B5FEF] rounded-full"
              style={{ width: `${Math.min(100, (kbsUsed / kbsMax) * 100)}%` }}
            />
          </div>
        )}
      </div>

      {/* Knowledge Base List */}
      <div className="space-y-4">
        {myKnowledgeBases.map((kb, i) => {
          const Icon = STATUS_ICON[kb.status]
          return (
            <motion.div
              key={kb.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0',
                  kb.status === 'error' ? 'bg-red-50' : kb.status === 'processing' ? 'bg-blue-50' : 'bg-indigo-50'
                )}>
                  <Icon
                    size={20}
                    className={cn(STATUS_ICON_COLOR[kb.status])}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-slate-800">{kb.name}</p>
                    <StatusBadge status={kb.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{kb.description}</p>

                  {/* Stats row */}
                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <FileText size={12} className="text-slate-400" />
                      <span>{kb.documentCount} document{kb.documentCount !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatSize(kb.sizeKb)}
                    </div>
                    <div className="text-xs text-slate-400">
                      Updated {formatRelativeTime(kb.lastUpdated)}
                    </div>
                    <div className="text-xs text-slate-400">
                      Created {formatDate(kb.createdAt)}
                    </div>
                  </div>

                  {/* Assigned agents */}
                  {kb.agentNames.length > 0 ? (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                      <Zap size={12} className="text-[#5B5FEF] flex-shrink-0" />
                      <span className="text-xs text-slate-500">Used by:</span>
                      {kb.agentNames.map(name => (
                        <span
                          key={name}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : kb.status === 'processing' ? (
                    <p className="text-xs text-blue-600 mt-3 flex items-center gap-1">
                      <Loader2 size={11} className="animate-spin" />
                      Processing documents — this usually takes a few minutes.
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-100">
                      Not assigned to any agent yet
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Read-only notice */}
      <p className="text-xs text-slate-400 text-center">
        Knowledge base management is handled by your account team. Contact support to add or update content.
      </p>
    </div>
  )
}
