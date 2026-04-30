'use client'

import { useState, useMemo } from 'react'
import { mockCalls } from '@/lib/mock-data'
import type { Call } from '@/types/admin'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { DataTable } from '@/components/shared/DataTable'
import type { Column } from '@/components/shared/DataTable'
import { formatRelativeTime, formatDuration, formatDollars } from '@/lib/format'
import { cn } from '@/lib/utils'
import { Phone } from 'lucide-react'

type CallRow = Call

const DIRECTION_FILTERS = ['All', 'inbound', 'outbound'] as const
const STATUS_FILTERS = ['All', 'completed', 'failed', 'busy', 'no-answer'] as const
const SENTIMENT_FILTERS = ['All', 'positive', 'neutral', 'negative'] as const

const columns: Column<CallRow>[] = [
  {
    key: 'timestamp',
    label: 'Time',
    sortable: true,
    render: (row) => <span className="text-xs text-slate-400">{formatRelativeTime(row.timestamp)}</span>,
  },
  {
    key: 'fromNumber',
    label: 'From→To',
    render: (row) => (
      <div className="font-mono text-xs text-slate-600">
        <div>{row.fromNumber}</div>
        <div className="text-slate-400">→ {row.toNumber}</div>
      </div>
    ),
  },
  {
    key: 'duration',
    label: 'Duration',
    sortable: true,
    render: (row) => <span className="text-sm text-slate-600">{formatDuration(row.duration)}</span>,
  },
  {
    key: 'customerName',
    label: 'Customer',
    sortable: true,
    render: (row) => <span className="text-sm text-slate-700">{row.customerName}</span>,
  },
  {
    key: 'agentName',
    label: 'Agent',
    render: (row) => <span className="text-xs text-slate-500">{row.agentName}</span>,
  },
  {
    key: 'direction',
    label: 'Direction',
    sortable: true,
    render: (row) => <StatusBadge status={row.direction} />,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
  {
    key: 'sentiment',
    label: 'Sentiment',
    sortable: true,
    render: (row) => <StatusBadge status={row.sentiment} />,
  },
  {
    key: 'leadScore',
    label: 'Score',
    sortable: true,
    render: (row) => (
      <span className={cn(
        'font-bold text-sm',
        row.leadScore > 70 ? 'text-emerald-600' :
        row.leadScore > 40 ? 'text-amber-600' :
        'text-red-500'
      )}>
        {row.leadScore}
      </span>
    ),
  },
  {
    key: 'costBilled',
    label: 'Cost',
    sortable: true,
    render: (row) => (
      <span className="text-sm text-slate-600">{formatDollars(row.costBilled / 100, 2)}</span>
    ),
  },
]

export function CallsOverview() {
  const [search, setSearch] = useState('')
  const [directionFilter, setDirectionFilter] = useState<typeof DIRECTION_FILTERS[number]>('All')
  const [statusFilter, setStatusFilter] = useState<typeof STATUS_FILTERS[number]>('All')
  const [sentimentFilter, setSentimentFilter] = useState<typeof SENTIMENT_FILTERS[number]>('All')

  const filtered = useMemo(() => {
    return mockCalls.filter(call => {
      if (directionFilter !== 'All' && call.direction !== directionFilter) return false
      if (statusFilter !== 'All' && call.status !== statusFilter) return false
      if (sentimentFilter !== 'All' && call.sentiment !== sentimentFilter) return false
      if (search) {
        const q = search.toLowerCase()
        if (
          !call.customerName.toLowerCase().includes(q) &&
          !call.agentName.toLowerCase().includes(q) &&
          !call.fromNumber.includes(q) &&
          !call.toNumber.includes(q)
        ) return false
      }
      return true
    })
  }, [search, directionFilter, statusFilter, sentimentFilter])

  const completed = filtered.filter(c => c.status === 'completed').length
  const failed = filtered.filter(c => c.status === 'failed').length
  const avgDuration = filtered.length > 0
    ? Math.round(filtered.reduce((s, c) => s + c.duration, 0) / filtered.length)
    : 0

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          All Calls
          <span className="ml-2 text-lg font-semibold text-slate-400">({filtered.length})</span>
        </h1>
        <p className="text-sm text-slate-500 mt-1">Platform-wide call log across all customers and agents</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Calls', value: String(filtered.length), icon: <Phone size={16} /> },
          { label: 'Avg Duration', value: formatDuration(avgDuration) },
          { label: 'Completed', value: `${filtered.length > 0 ? Math.round((completed / filtered.length) * 100) : 0}%` },
          { label: 'Failed', value: `${filtered.length > 0 ? Math.round((failed / filtered.length) * 100) : 0}%` },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by customer, agent, or phone number..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
        />

        <div className="flex flex-wrap gap-4">
          {/* Direction */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Direction:</span>
            <div className="flex gap-1">
              {DIRECTION_FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setDirectionFilter(f)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-semibold transition-colors capitalize',
                    directionFilter === f ? 'bg-[#5B5FEF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status:</span>
            <div className="flex gap-1 flex-wrap">
              {STATUS_FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-semibold transition-colors capitalize',
                    statusFilter === f ? 'bg-[#5B5FEF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Sentiment */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Sentiment:</span>
            <div className="flex gap-1">
              {SENTIMENT_FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setSentimentFilter(f)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-semibold transition-colors capitalize',
                    sentimentFilter === f ? 'bg-[#5B5FEF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable<CallRow>
          columns={columns}
          data={filtered as unknown as CallRow[]}
          pageSize={25}
          emptyMessage="No calls match the current filters"
        />
      </div>
    </div>
  )
}
