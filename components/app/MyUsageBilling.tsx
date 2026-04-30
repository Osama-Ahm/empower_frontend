'use client'

import { motion } from 'framer-motion'
import { Download, CheckCircle, XCircle, CreditCard, TrendingUp } from 'lucide-react'
import { Chart } from '@/components/shared/Chart'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { myMonthlyUsage, myInvoices } from '@/lib/mock-user-data'
import { MOCK_USER } from '@/lib/user-auth'
import { formatDollars, formatMinutes, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const usageChartData = myMonthlyUsage.map(m => ({
  month: m.month.slice(5),
  'Minutes Used': m.voiceMinutes,
}))

const PLAN_FEATURES: Record<string, { label: string; starter: boolean; growth: boolean; scale: boolean }[]> = {
  features: [
    { label: 'Voice minutes included',  starter: true,  growth: true,  scale: true },
    { label: 'Calendar booking',        starter: true,  growth: true,  scale: true },
    { label: 'CRM integration',         starter: false, growth: true,  scale: true },
    { label: 'Multilingual agents',     starter: false, growth: true,  scale: true },
    { label: 'HITL review queue',       starter: false, growth: true,  scale: true },
    { label: 'Outbound campaigns',      starter: false, growth: true,  scale: true },
    { label: 'White-label portal',      starter: false, growth: false, scale: true },
    { label: 'Unlimited agents',        starter: false, growth: false, scale: true },
    { label: 'Unlimited knowledge bases', starter: false, growth: false, scale: true },
  ],
}

export function MyUsageBilling() {
  const u = MOCK_USER
  const currentUsage = myMonthlyUsage[myMonthlyUsage.length - 1]
  const minutesPct = Math.min(100, Math.round((u.minutesThisMonth / u.minutesIncluded) * 100))

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Usage & Billing</h1>
        <p className="text-sm text-slate-500 mt-1">Monitor your consumption and manage your subscription</p>
      </div>

      {/* Billing Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
        >
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Current Plan</p>
          <p className="text-2xl font-black text-slate-900">{u.plan}</p>
          <p className="text-sm text-slate-500 mt-1">{formatDollars(u.mrr)}/month</p>
          <StatusBadge status={u.status} className="mt-2" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
        >
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Next Invoice</p>
          <p className="text-2xl font-black text-slate-900">{formatDollars(u.nextInvoiceAmount)}</p>
          <p className="text-sm text-slate-500 mt-1">Due {u.renewalDate}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <CreditCard size={12} className="text-slate-400" />
            <span className="text-xs text-slate-500">{u.paymentMethod}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
        >
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Minutes This Month</p>
          <p className="text-2xl font-black text-slate-900">{formatMinutes(u.minutesThisMonth)}</p>
          <p className="text-sm text-slate-500 mt-1">of {formatMinutes(u.minutesIncluded)} included</p>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all', minutesPct >= 90 ? 'bg-red-500' : minutesPct >= 75 ? 'bg-amber-500' : 'bg-[#5B5FEF]')}
              style={{ width: `${minutesPct}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">{minutesPct}% used · $0.14/min overage</p>
        </motion.div>
      </div>

      {/* Usage Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <p className="text-sm font-semibold text-slate-800 mb-1">Voice Minutes — Last 12 Months</p>
        <p className="text-xs text-slate-400 mb-4">Monthly consumption vs. your {formatMinutes(u.minutesIncluded)} included limit</p>
        <Chart
          type="area"
          data={usageChartData}
          xKey="month"
          dataKeys={[{ key: 'Minutes Used', label: 'Minutes Used', color: '#5B5FEF' }]}
          height={220}
          formatY={v => `${(v / 1000).toFixed(1)}k`}
          referenceLine={{ y: u.minutesIncluded, label: `${formatMinutes(u.minutesIncluded)} limit` }}
        />
      </div>

      {/* Plan Comparison */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Plan Comparison</p>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5B5FEF] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors">
            <TrendingUp size={13} />
            Upgrade Plan
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Feature</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wide">Starter</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-[#5B5FEF] uppercase tracking-wide bg-indigo-50">
                  Growth <span className="ml-1 text-[9px] bg-[#5B5FEF] text-white rounded px-1 py-0.5">Your Plan</span>
                </th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-violet-600 uppercase tracking-wide">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PLAN_FEATURES.features.map(f => (
                <tr key={f.label} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 text-sm text-slate-700">{f.label}</td>
                  <td className="px-4 py-3 text-center">
                    {f.starter ? <CheckCircle size={16} className="text-emerald-500 mx-auto" /> : <XCircle size={16} className="text-slate-200 mx-auto" />}
                  </td>
                  <td className="px-4 py-3 text-center bg-indigo-50/30">
                    {f.growth ? <CheckCircle size={16} className="text-emerald-500 mx-auto" /> : <XCircle size={16} className="text-slate-200 mx-auto" />}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {f.scale ? <CheckCircle size={16} className="text-emerald-500 mx-auto" /> : <XCircle size={16} className="text-slate-200 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Invoice History</p>
        </div>
        <div className="divide-y divide-slate-100">
          {myInvoices.map(inv => (
            <div key={inv.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800">{inv.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">{formatDate(inv.date)}</p>
              </div>
              <p className="text-sm font-bold text-slate-800">{formatDollars(inv.amount)}</p>
              <StatusBadge status={inv.status} />
              <button className="ml-2 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors" title="Download invoice">
                <Download size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
