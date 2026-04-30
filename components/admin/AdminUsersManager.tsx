'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Plus, Trash2, Edit3 } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { mockAdminUsers } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

export function AdminUsers() {
  const columns: Column<typeof mockAdminUsers[0]>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', sortable: true, render: (row: any) => <StatusBadge status={row.role.toLowerCase().replace(/ /g, '-')} /> },
    {
      key: 'lastLogin',
      label: 'Last Login',
      sortable: true,
      render: (row: any) => row.lastLogin ? formatDate(row.lastLogin) : 'Never',
    },
  ]

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Users</h1>
            <p className="text-slate-500">Manage admin team members and permissions</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
            <Plus size={18} />
            Add Admin
          </button>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <DataTable data={mockAdminUsers as any} columns={columns as any} pageSize={10} />
      </motion.div>
    </div>
  )
}
