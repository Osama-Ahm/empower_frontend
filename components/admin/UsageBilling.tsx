'use client'

import { mockMonthlyMetrics, mockCustomers, mockVendorUsage } from '@/lib/mock-data'
import { formatDollars, formatPct, formatNumber } from '@/lib/format'
import { Chart } from '@/components/shared/Chart'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { DataTable } from '@/components/shared/DataTable'
import type { Column } from '@/components/shared/DataTable'
import { Download } from 'lucide-react'

const revenueData = mockMonthlyMetrics.map(m => ({
  month: m.month.slice(5),
  Revenue: m.revenue,
  'Vendor Cost': m.vendorCost,
}))

const marginData = mockMonthlyMetrics.map(m => ({
  month: m.month.slice(5),
  'Margin %': m.marginPct,
}))

const customerData = mockMonthlyMetrics.map(m => ({
  month: m.month.slice(5),
  Customers: m.customerCount,
}))

type CustomerRow = {
  rank: number
  id: string
  name: string
  plan: string
  mrr: number
  lifetimeRevenue: number
  lifetimeVendorCost: number
  netMargin: number
  marginPct: number
}

const topCustomers: CustomerRow[] = [...mockCustomers]
  .sort((a, b) => (b.lifetimeRevenue - b.lifetimeVendorCost) - (a.lifetimeRevenue - a.lifetimeVendorCost))
  .slice(0, 15)
  .map((c, i) => {
    const netMargin = c.lifetimeRevenue - c.lifetimeVendorCost
    const marginPct = c.lifetimeRevenue > 0 ? Math.round((netMargin / c.lifetimeRevenue) * 100) : 0
    return {
      rank: i + 1,
      id: c.id,
      name: c.name,
      plan: c.plan,
      mrr: c.mrr,
      lifetimeRevenue: c.lifetimeRevenue,
      lifetimeVendorCost: c.lifetimeVendorCost,
      netMargin,
      marginPct,
    }
  })

const customerColumns: Column<CustomerRow>[] = [
  { key: 'rank', label: '#', className: 'text-slate-400 font-mono text-xs w-8' },
  { key: 'name', label: 'Customer', sortable: true, className: 'font-medium text-slate-800' },
  {
    key: 'plan', label: 'Plan', sortable: true,
    render: (row) => <StatusBadge status={row.plan.toLowerCase()} />,
  },
  {
    key: 'mrr', label: 'MRR', sortable: true,
    render: (row) => formatDollars(row.mrr),
  },
  {
    key: 'lifetimeRevenue', label: 'Lifetime Rev', sortable: true,
    render: (row) => formatDollars(row.lifetimeRevenue),
  },
  {
    key: 'lifetimeVendorCost', label: 'Vendor Cost', sortable: true,
    render: (row) => formatDollars(row.lifetimeVendorCost),
  },
  {
    key: 'netMargin', label: 'Net Margin', sortable: true,
    render: (row) => (
      <span className="font-bold text-emerald-600">{formatDollars(row.netMargin)}</span>
    ),
  },
  {
    key: 'marginPct', label: 'Margin %', sortable: true,
    render: (row) => (
      <span className={
        row.marginPct > 50 ? 'text-emerald-600 font-semibold' :
        row.marginPct >= 30 ? 'text-amber-600 font-semibold' :
        'text-red-600 font-semibold'
      }>
        {formatPct(row.marginPct, 0)}
      </span>
    ),
  },
]

const pieData = mockVendorUsage.map(v => ({
  name: v.provider,
  value: v.pct,
}))

export function UsageBilling() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Usage & Billing Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Platform-wide revenue, vendor costs, and margin analytics</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Revenue vs Vendor Cost</p>
          <Chart
            type="bar-multi"
            data={revenueData as Record<string, unknown>[]}
            dataKeys={[
              { key: 'Revenue', label: 'Revenue', color: '#5B5FEF' },
              { key: 'Vendor Cost', label: 'Vendor Cost', color: '#F59E0B' },
            ]}
            xKey="month"
            height={240}
            formatY={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Margin %</p>
          <Chart
            type="line"
            data={marginData as Record<string, unknown>[]}
            dataKeys={[{ key: 'Margin %', label: 'Margin %', color: '#00D9A5' }]}
            xKey="month"
            height={240}
            formatY={(v) => `${v}%`}
            referenceLine={{ y: 65, label: '65% target' }}
          />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Customer Count</p>
          <Chart
            type="area"
            data={customerData as Record<string, unknown>[]}
            dataKeys={[{ key: 'Customers', label: 'Customers', color: '#8B5CF6' }]}
            xKey="month"
            height={240}
            formatY={(v) => String(v)}
          />
        </div>
      </div>

      {/* Top Customers Table */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Top Customers by Margin Contribution</p>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <DataTable<CustomerRow>
            columns={customerColumns}
            data={topCustomers as unknown as CustomerRow[]}
            pageSize={15}
            emptyMessage="No customer data available"
            rowClassName={(row) =>
              row.marginPct > 50 ? 'bg-emerald-50/30' :
              row.marginPct >= 30 ? 'bg-amber-50/30' :
              'bg-red-50/30'
            }
          />
        </div>
      </div>

      {/* Provider Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Voice Provider Distribution</p>
          <Chart
            type="pie"
            data={pieData as Record<string, unknown>[]}
            dataKeys={[
              { key: 'value', label: 'Usage %', color: '#5B5FEF' },
              { key: 'value', label: 'Usage %', color: '#00D9A5' },
            ]}
            xKey="name"
            height={260}
          />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Provider Usage Stats</p>
          <div className="space-y-4 mt-2">
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm font-medium text-slate-700">Total minutes</span>
              <span className="text-sm font-bold text-slate-900">{formatNumber(142350)} min</span>
            </div>
            {mockVendorUsage.map((v) => (
              <div key={v.provider} className="py-3 border-b border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-slate-700">{v.provider}</span>
                  <span className="text-sm font-bold text-slate-900">{formatDollars(v.totalCost)}</span>
                </div>
                <p className="text-xs text-slate-500">
                  {formatNumber(v.minutes)} min @ ${v.costPerMinute.toFixed(2)}/min = {formatDollars(v.totalCost)}
                </p>
                <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5B5FEF] rounded-full"
                    style={{ width: `${v.pct}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-semibold text-slate-700">Total cost</span>
              <span className="text-base font-black text-slate-900">$19,857</span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={14} />
          Export Revenue Report (CSV)
        </button>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={14} />
          Export Margin Analysis (Excel)
        </button>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={14} />
          Export Usage Data (CSV)
        </button>
      </div>
    </div>
  )
}
