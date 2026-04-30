'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Plus, Reply, Eye } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { mockSupportTickets } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

export function SupportTickets() {
  const columns: Column<typeof mockSupportTickets[0]>[] = [
    { key: 'id', label: 'Ticket ID', sortable: true },
    { key: 'customerName', label: 'Customer', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (row: any) => <StatusBadge status={row.status} /> },
    { key: 'priority', label: 'Priority', sortable: true, render: (row: any) => <StatusBadge status={row.priority} /> },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (row: any) => formatDate(row.createdAt),
    },
  ]

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Support Tickets</h1>
            <p className="text-slate-500">Customer support requests and issues</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
            <Plus size={18} />
            Create Ticket
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <p className="text-sm text-slate-500 mb-1">Open</p>
          <p className="text-3xl font-bold text-slate-900">{mockSupportTickets.filter(t => t.status === 'open').length}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <p className="text-sm text-slate-500 mb-1">In Progress</p>
          <p className="text-3xl font-bold text-slate-900">{mockSupportTickets.filter(t => t.status === 'in-progress').length}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <p className="text-sm text-slate-500 mb-1">Closed</p>
          <p className="text-3xl font-bold text-slate-900">{mockSupportTickets.filter(t => t.status === 'closed').length}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <p className="text-sm text-slate-500 mb-1">Avg Response</p>
          <p className="text-3xl font-bold text-slate-900">2.4h</p>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <DataTable data={mockSupportTickets as any} columns={columns as any} pageSize={10} />
      </motion.div>
    </div>
  )
}
