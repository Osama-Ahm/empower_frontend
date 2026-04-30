'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Search, Download } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { mockAuditLogs } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

export function AuditLog() {
  const [searchTerm, setSearchTerm] = useState('')

  const filtered = mockAuditLogs.filter(log =>
    log.actor.includes(searchTerm) || log.action.includes(searchTerm)
  )

  const columns: Column<typeof mockAuditLogs[0]>[] = [
    { key: 'actor', label: 'User', sortable: true },
    { key: 'action', label: 'Action', sortable: true },
    { key: 'resourceType', label: 'Resource', sortable: true },
    { key: 'details', label: 'Details', sortable: false },
    {
      key: 'timestamp',
      label: 'Date',
      sortable: true,
      render: (row: any) => formatDate(row.timestamp),
    },
  ]

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Audit Log</h1>
        <p className="text-slate-500">Complete record of all admin actions and changes</p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 mb-6"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by user or action..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50">
          <Download size={18} />
        </button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <DataTable data={filtered as any} columns={columns as any} pageSize={20} />
      </motion.div>
    </div>
  )
}
