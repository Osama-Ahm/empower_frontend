'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Building2, MoreHorizontal } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { mockVendors, mockVendorUsage } from '@/lib/mock-data'
import { formatDollars } from '@/lib/format'

export function VendorsManagement() {
  const columns: Column<typeof mockVendors[0]>[] = [
    { key: 'name', label: 'Vendor', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    {
      key: 'currentMonthSpend',
      label: 'Monthly Spend',
      sortable: true,
      render: (row: any) => formatDollars(row.currentMonthSpend),
    },
    { key: 'ytdSpend', label: 'YTD Spend', sortable: true, render: (row: any) => formatDollars(row.ytdSpend) },
  ]

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Vendor Accounts</h1>
        <p className="text-slate-500">Track costs and spending across communication vendors</p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="text-slate-400" size={20} />
            <p className="text-sm text-slate-500">Active Vendors</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{mockVendors.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-slate-400" size={20} />
            <p className="text-sm text-slate-500">Total Monthly Spend</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">
            {formatDollars(mockVendors.reduce((sum, v) => sum + v.currentMonthSpend, 0))}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-slate-400" size={20} />
            <p className="text-sm text-slate-500">Avg. Tier</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">Enterprise</p>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <DataTable data={mockVendors as any} columns={columns as any} pageSize={10} />
      </motion.div>
    </div>
  )
}
