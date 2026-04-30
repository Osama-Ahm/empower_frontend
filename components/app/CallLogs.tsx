'use client'

import { useState, useMemo } from 'react'
import { Download, Search } from 'lucide-react'
import { DataTable } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import type { Column } from '@/components/shared/DataTable'
import type { Call } from '@/types/admin'
import { myCalls } from '@/lib/mock-user-data'
import { formatDuration, formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/utils'

const DIRECTION_FILTERS = ['All', 'inbound', 'outbound'] as const
const STATUS_FILTERS = ['All', 'completed', 'failed', 'busy', 'no-answer'] as const
const SENTIMENT_FILTERS = ['All', 'positive', 'neutral', 'negative'] as const

type CallRow = Call & Record<string, unknown>

const columns: Column<CallRow>[] = [
  {
    key: 'direction',
    label: 'Type',
    sortable: true,
    render: row => <StatusBadge status={row.direction} />,
  },
  {
    key: 'fromNumber',
    label: 'Caller',
    render: row => <span className="font-mono text-xs text-slate-600">{row.fromNumber}</span>,
  },
  {
    key: 'agentName',
    label: 'Agent',
    sortable: true,
    render: row => <span className="text-sm font-medium text-slate-700">{row.agentName}</span>,
  },
  {
    key: 'duration',
    label: 'Duration',
    sortable: true,
    render: row => <span className="font-mono text-xs text-slate-600">{formatDuration(row.duration)}</span>,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: row => <StatusBadge status={row.status} />,
  },
  {
    key: 'sentiment',
    label: 'Sentiment',
    sortable: true,
    render: row => <StatusBadge status={row.sentiment} />,
  },
  {
    key: 'leadScore',
    label: 'Lead Score',
    sortable: true,
    headerClassName: 'text-right',
    className: 'text-right',
    render: row => (
      <span className={cn(
        'font-bold text-sm',
        row.leadScore >= 70 ? 'text-emerald-600' : row.leadScore >= 40 ? 'text-amber-600' : 'text-red-500'
      )}>
        {row.leadScore}
      </span>
    ),
  },
  {
    key: 'timestamp',
    label: 'Time',
    sortable: true,
    render: row => <span className="text-xs text-slate-400">{formatRelativeTime(row.timestamp)}</span>,
  },
]

export function CallLogs() {
  const [direction, setDirection] = useState<typeof DIRECTION_FILTERS[number]>('All')
  const [status, setStatus] = useState<typeof STATUS_FILTERS[number]>('All')
  const [sentiment, setSentiment] = useState<typeof SENTIMENT_FILTERS[number]>('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() =>
    myCalls.filter(c => {
      if (direction !== 'All' && c.direction !== direction) return false
      if (status !== 'All' && c.status !== status) return false
      if (sentiment !== 'All' && c.sentiment !== sentiment) return false
      if (search && !c.fromNumber.includes(search) && !c.agentName.toLowerCase().includes(search.toLowerCase())) return false
      return true
    }),
    [direction, status, sentiment, search]
  )

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Call Logs
            <span className="ml-2 text-lg font-semibold text-slate-400">({filtered.length})</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">Full history of calls handled by your agents</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search number or agent…"
            className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 w-48"
          />
        </div>

        <FilterPills label="Direction" options={DIRECTION_FILTERS} value={direction} onChange={v => setDirection(v as typeof direction)} />
        <FilterPills label="Status" options={STATUS_FILTERS} value={status} onChange={v => setStatus(v as typeof status)} />
        <FilterPills label="Sentiment" options={SENTIMENT_FILTERS} value={sentiment} onChange={v => setSentiment(v as typeof sentiment)} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable<CallRow>
          columns={columns}
          data={filtered as unknown as CallRow[]}
          pageSize={20}
          emptyMessage="No calls match the current filters"
        />
      </div>
    </div>
  )
}

function FilterPills<T extends string>({
  label, options, value, onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}:</span>
      <div className="flex gap-1">
        {options.map(o => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize',
              value === o
                ? 'bg-[#5B5FEF] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            )}
          >
            {o.replace('-', ' ')}
          </button>
        ))}
      </div>
    </div>
  )
}
