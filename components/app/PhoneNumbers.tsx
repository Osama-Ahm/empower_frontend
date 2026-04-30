'use client'

import { motion } from 'framer-motion'
import { PhoneCall, Zap, Plus, ArrowUpDown } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myPhoneNumbers } from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatDate, formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const DIRECTION_LABEL: Record<string, string> = {
  inbound:  'Inbound',
  outbound: 'Outbound',
  both:     'Inbound + Outbound',
}

export function PhoneNumbers() {
  const used = myPhoneNumbers.length
  const max = MOCK_USER.maxPhoneNumbers
  const atLimit = used >= max

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Phone Numbers</h1>
          <p className="text-sm text-slate-500 mt-1">
            {used} of {max} numbers used on your {MOCK_USER.plan} plan
          </p>
        </div>
        <button
          disabled={atLimit}
          title={atLimit ? `You've reached the ${max}-number limit on your ${MOCK_USER.plan} plan` : 'Acquire a new number'}
          className={cn(
            'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
            atLimit
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-[#5B5FEF] text-white hover:bg-indigo-600'
          )}
        >
          <Plus size={15} />
          Add Number
        </button>
      </div>

      {/* Quota Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-600">
            Number slots: {used} / {max}
          </p>
          <span className="text-xs text-slate-400">{MOCK_USER.plan} plan</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full', atLimit ? 'bg-amber-500' : 'bg-[#5B5FEF]')}
            style={{ width: `${(used / max) * 100}%` }}
          />
        </div>
      </div>

      {/* Number Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {myPhoneNumbers.map((num, i) => (
          <motion.div
            key={num.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                  <PhoneCall size={18} className="text-[#5B5FEF]" />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800 font-mono">{num.number}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{num.label}</p>
                </div>
              </div>
              <StatusBadge status={num.status} />
            </div>

            {/* Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ArrowUpDown size={12} className="text-slate-400 flex-shrink-0" />
                <span>{DIRECTION_LABEL[num.direction]}</span>
              </div>
              {num.agentName && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Zap size={12} className="text-[#5B5FEF] flex-shrink-0" />
                  <span>Assigned to <span className="font-semibold text-slate-700">{num.agentName}</span></span>
                </div>
              )}
              <div className="text-xs text-slate-400">
                Provider: <span className="font-medium text-slate-600">{num.provider}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">Today</p>
                <p className="text-lg font-black text-slate-800">{num.callsToday}</p>
                <p className="text-[10px] text-slate-400">calls</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide font-semibold">All Time</p>
                <p className="text-lg font-black text-slate-800">{formatNumber(num.callsTotal)}</p>
                <p className="text-[10px] text-slate-400">calls</p>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-3">Acquired {formatDate(num.acquiredAt)}</p>
          </motion.div>
        ))}

        {myPhoneNumbers.length === 0 && (
          <div className="col-span-full py-16 text-center text-sm text-slate-400">
            No phone numbers yet. Add one to start receiving calls.
          </div>
        )}
      </div>
    </div>
  )
}
