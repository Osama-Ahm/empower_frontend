'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle, AlertCircle, XCircle, RefreshCw, Link2, ExternalLink, Plus,
} from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myIntegrations, availableIntegrations } from '@/lib/mock-user-data'
import type { UserIntegration } from '@/types/app'
import { formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/utils'

const STATUS_ICON: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  connected:    CheckCircle,
  error:        AlertCircle,
  disconnected: XCircle,
}

const STATUS_ICON_COLOR: Record<string, string> = {
  connected:    'text-emerald-500',
  error:        'text-amber-500',
  disconnected: 'text-slate-400',
}

const CATEGORY_LABELS: Record<string, string> = {
  crm:           'CRM',
  calendar:      'Calendar',
  communication: 'Communication',
  telephony:     'Telephony',
  automation:    'Automation',
}

export function MyIntegrations() {
  const [refreshing, setRefreshing] = useState<string | null>(null)

  const handleRefresh = (id: string) => {
    setRefreshing(id)
    setTimeout(() => setRefreshing(null), 1500)
  }

  const connected = myIntegrations.filter(i => i.status !== 'disconnected').length
  const errors = myIntegrations.filter(i => i.status === 'error').length

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Integrations</h1>
        <p className="text-sm text-slate-500 mt-1">Connect your tools to get the most out of your AI agents</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Connected', value: connected, icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Need Attention', value: errors, icon: AlertCircle, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Available', value: availableIntegrations.length, icon: Plus, color: 'text-[#5B5FEF]', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3"
          >
            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', stat.bg)}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div>
              <p className="text-xl font-black text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Active Integrations */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Your Integrations</p>
        <div className="space-y-3">
          {myIntegrations.map((intg, i) => {
            const Icon = STATUS_ICON[intg.status]
            return (
              <motion.div
                key={intg.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className={cn(
                  'bg-white rounded-xl border p-4 shadow-sm',
                  intg.status === 'error' ? 'border-amber-200' : 'border-slate-200'
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <IntegrationLogo type={intg.type} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-slate-800">{intg.type}</p>
                        <StatusBadge status={intg.status} />
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                          {CATEGORY_LABELS[intg.category]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{intg.description}</p>
                      {intg.errorMessage && (
                        <p className="text-xs text-amber-700 mt-1.5 flex items-center gap-1">
                          <AlertCircle size={11} className="flex-shrink-0" />
                          {intg.errorMessage}
                        </p>
                      )}
                      {intg.status === 'connected' && (
                        <p className="text-[10px] text-slate-400 mt-1">Last synced {formatRelativeTime(intg.lastSync)}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {intg.status === 'error' ? (
                      <button className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold hover:bg-amber-100 transition-colors">
                        Reconnect
                      </button>
                    ) : intg.status === 'connected' ? (
                      <>
                        <button
                          onClick={() => handleRefresh(intg.id)}
                          disabled={refreshing === intg.id}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
                          title="Refresh sync"
                        >
                          <RefreshCw size={14} className={cn(refreshing === intg.id && 'animate-spin')} />
                        </button>
                        <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-colors">
                          Disconnect
                        </button>
                      </>
                    ) : (
                      <button className="px-3 py-1.5 rounded-lg bg-[#5B5FEF] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors">
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Available to Connect */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Available Integrations</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableIntegrations.map((intg, i) => (
            <motion.div
              key={intg.type}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3"
            >
              <IntegrationLogo type={intg.type} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-800">{intg.type}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                    {CATEGORY_LABELS[intg.category]}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{intg.description}</p>
              </div>
              <button className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-colors">
                <Link2 size={12} />
                Connect
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

const LOGO_COLORS: Record<string, string> = {
  HubSpot:        'bg-orange-50 text-orange-600',
  Salesforce:     'bg-blue-50 text-blue-600',
  GoHighLevel:    'bg-indigo-50 text-indigo-600',
  'Google Calendar': 'bg-emerald-50 text-emerald-600',
  Calendly:       'bg-teal-50 text-teal-600',
  Slack:          'bg-violet-50 text-violet-600',
  Twilio:         'bg-red-50 text-red-600',
  Telnyx:         'bg-cyan-50 text-cyan-600',
  Webhook:        'bg-slate-50 text-slate-600',
  Zapier:         'bg-orange-50 text-orange-500',
}

function IntegrationLogo({ type }: { type: string }) {
  return (
    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0', LOGO_COLORS[type] ?? 'bg-slate-50 text-slate-500')}>
      {type.slice(0, 2).toUpperCase()}
    </div>
  )
}
