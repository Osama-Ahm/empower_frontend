'use client'

import { useState, useMemo } from 'react'
import { mockAgents } from '@/lib/mock-data'
import type { Agent } from '@/types/admin'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { DataTable } from '@/components/shared/DataTable'
import type { Column } from '@/components/shared/DataTable'
import { formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/utils'

type AgentRow = Agent

const PROVIDER_FILTERS = ['All', 'Retell', 'Vapi'] as const
const STATUS_FILTERS = ['All', 'active', 'paused', 'archived'] as const

const columns: Column<AgentRow>[] = [
  {
    key: 'name',
    label: 'Agent Name',
    sortable: true,
    render: (row) => <span className="font-medium text-slate-800">{row.name}</span>,
  },
  {
    key: 'customerName',
    label: 'Customer',
    sortable: true,
    render: (row) => <span className="text-slate-500 text-sm">{row.customerName}</span>,
  },
  {
    key: 'provider',
    label: 'Provider',
    sortable: true,
    render: (row) => <StatusBadge status={row.provider.toLowerCase()} />,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
  {
    key: 'phoneNumber',
    label: 'Phone',
    render: (row) => (
      <span className="font-mono text-xs text-slate-600">{row.phoneNumber}</span>
    ),
  },
  {
    key: 'callsToday',
    label: 'Calls Today',
    sortable: true,
    headerClassName: 'text-right',
    className: 'text-right',
    render: (row) => (
      <span className="font-bold text-slate-800">{row.callsToday}</span>
    ),
  },
  {
    key: 'lastActive',
    label: 'Last Active',
    sortable: true,
    render: (row) => (
      <span className="text-xs text-slate-400">{formatRelativeTime(row.lastActive)}</span>
    ),
  },
]

export function AgentsOverview() {
  const [providerFilter, setProviderFilter] = useState<'All' | 'Retell' | 'Vapi'>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | 'active' | 'paused' | 'archived'>('All')

  const filtered = useMemo(() => {
    return mockAgents.filter(agent => {
      if (providerFilter !== 'All' && agent.provider !== providerFilter) return false
      if (statusFilter !== 'All' && agent.status !== statusFilter) return false
      return true
    })
  }, [providerFilter, statusFilter])

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          All Agents
          <span className="ml-2 text-lg font-semibold text-slate-400">({filtered.length})</span>
        </h1>
        <p className="text-sm text-slate-500 mt-1">Platform-wide agent management across all customers</p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Provider:</span>
          <div className="flex gap-1">
            {PROVIDER_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setProviderFilter(f)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors',
                  providerFilter === f
                    ? 'bg-[#5B5FEF] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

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
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable<AgentRow>
          columns={columns}
          data={filtered as unknown as AgentRow[]}
          pageSize={20}
          emptyMessage="No agents match the current filters"
        />
      </div>
    </div>
  )
}
