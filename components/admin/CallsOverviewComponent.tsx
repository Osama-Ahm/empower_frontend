'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Phone, Upload, Download, Eye, MoreHorizontal, Clock } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { mockCalls } from '@/lib/mock-data'
import { formatMinutes, formatDollars, formatRelativeTime, formatDate } from '@/lib/format'

export function CallsOverview() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  const filtered = mockCalls.filter(call => {
    const matchesSearch = call.customerId.includes(searchTerm) || call.agentId.includes(searchTerm)
    const matchesStatus = !filterStatus || call.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const columns: Column<typeof mockCalls[0]>[] = [
    { key: 'id', label: 'Call ID', sortable: true },
    { key: 'customerId', label: 'Customer', sortable: true },
    { key: 'direction', label: 'Direction', sortable: true, render: (row: any) => <StatusBadge status={row.direction} /> },
    { key: 'status', label: 'Status', sortable: true, render: (row: any) => <StatusBadge status={row.status} /> },
    {
      key: 'duration',
      label: 'Duration',
      sortable: true,
      render: (row: any) => formatMinutes(row.duration),
    },
    {
      key: 'costProvider',
      label: 'Cost',
      sortable: true,
      render: (row: any) => formatDollars(row.costProvider),
    },
    {
      key: 'timestamp',
      label: 'Date',
      sortable: true,
      render: (row: any) => formatDate(row.timestamp),
    },
  ] as any

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Calls</h1>
        <p className="text-slate-500">All platform-wide AI agent calls</p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-3 mb-6"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by customer or agent ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50">
            <Download size={18} />
          </button>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
            <Upload size={18} />
          </button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-2 mb-6 overflow-x-auto pb-2"
      >
        {['completed', 'failed', 'busy', 'in-progress'].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(filterStatus === status ? null : status)}
            className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filterStatus === status
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {status}
          </button>
        ))}
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <DataTable data={filtered as any} columns={columns as any} pageSize={10} />
      </motion.div>
    </div>
  )
}
