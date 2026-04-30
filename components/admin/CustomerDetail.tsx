'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ChevronRight, Copy, ExternalLink, MoreHorizontal, Phone, Zap,
  CheckCircle, XCircle, AlertCircle, Edit3, Plus, Download,
} from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Chart } from '@/components/shared/Chart'
import { DataTable, Column } from '@/components/shared/DataTable'
import { ConfirmationModal } from '@/components/shared/ConfirmationModal'
import { mockCustomers, mockAgents, mockCalls, mockAuditLogs, mockSupportTickets } from '@/lib/mock-data'
import { formatDollars, formatMinutes, formatDuration, formatDate, formatRelativeTime, formatPct } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Customer, Call, Agent } from '@/types/admin'

const TABS = ['Overview', 'Agents', 'Calls', 'Billing', 'Integrations', 'Support', 'Audit'] as const
type Tab = typeof TABS[number]

function QuickStat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
      <span className="text-xs text-slate-500">{label}</span>
      <span className={cn('text-sm font-semibold', highlight ? 'text-emerald-600' : 'text-slate-800')}>{value}</span>
    </div>
  )
}

function ActionButton({ label, icon: Icon, onClick, danger }: { label: string; icon: React.ElementType; onClick?: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className={cn('flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm font-medium border transition-colors',
      danger ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
    )}>
      <Icon size={14} className="flex-shrink-0" /> {label}
    </button>
  )
}

interface CustomerDetailProps { id: string }

export function CustomerDetail({ id }: CustomerDetailProps) {
  const customer = mockCustomers.find(c => c.id === id) ?? mockCustomers[0]
  const agents = mockAgents.filter(a => a.customerId === customer.id)
  const calls = mockCalls.filter(c => c.customerId === customer.id).slice(0, 20)
  const tickets = mockSupportTickets.filter(t => t.customerId === customer.id)
  const audits = mockAuditLogs.filter(a => a.resourceId === customer.id).slice(0, 20)

  const [activeTab, setActiveTab] = useState<Tab>('Overview')
  const [suspendOpen, setSuspendOpen] = useState(false)
  const [notes, setNotes] = useState(customer.notes ?? '')

  const margin = customer.lifetimeRevenue - customer.lifetimeVendorCost
  const marginPct = customer.lifetimeRevenue > 0 ? (margin / customer.lifetimeRevenue) * 100 : 0

  // Mock daily calls for chart
  const callsChartData = Array.from({ length: 30 }, (_, i) => ({
    day: String(i + 1),
    Calls: Math.round(customer.totalCalls / 30 * (0.6 + Math.random() * 0.8)),
  }))

  const agentCols: Column<Agent>[] = [
    { key: 'name', label: 'Agent Name', sortable: true, render: r => <span className="font-medium text-slate-800">{r.name}</span> },
    { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { key: 'provider', label: 'Provider', render: r => <StatusBadge status={r.provider.toLowerCase()} /> },
    { key: 'phoneNumber', label: 'Phone', render: r => <span className="font-mono text-xs text-slate-500">{r.phoneNumber}</span> },
    { key: 'callsToday', label: 'Calls Today', sortable: true, className: 'text-right', headerClassName: 'text-right', render: r => <span className="font-semibold text-slate-700">{r.callsToday}</span> },
    { key: 'lastActive', label: 'Last Active', render: r => <span className="text-slate-400 text-xs">{formatRelativeTime(r.lastActive)}</span> },
  ]

  const callCols: Column<Call>[] = [
    { key: 'timestamp', label: 'Time', sortable: true, render: r => <span className="text-slate-500 text-xs">{formatRelativeTime(r.timestamp)}</span> },
    { key: 'duration', label: 'Duration', sortable: true, render: r => <span className="font-mono text-xs">{formatDuration(r.duration)}</span> },
    { key: 'direction', label: 'Direction', render: r => <StatusBadge status={r.direction} /> },
    { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { key: 'sentiment', label: 'Sentiment', render: r => <StatusBadge status={r.sentiment} /> },
    { key: 'leadScore', label: 'Score', sortable: true, render: r => (
      <span className={cn('font-bold text-sm', r.leadScore > 70 ? 'text-emerald-600' : r.leadScore > 40 ? 'text-amber-600' : 'text-red-500')}>{r.leadScore}</span>
    )},
  ]

  const MOCK_INTEGRATIONS = [
    { name: 'HubSpot', status: 'connected', lastSync: '2 hours ago' },
    { name: 'Google Calendar', status: 'connected', lastSync: '1 hour ago' },
    { name: 'Salesforce', status: 'disconnected', lastSync: 'Never' },
    { name: 'Slack', status: 'error', lastSync: '3 days ago' },
  ]

  const MOCK_PAYMENTS = [
    { date: '2025-04-01', amount: customer.mrr, status: 'paid', invoice: '#INV-1042' },
    { date: '2025-03-01', amount: customer.mrr, status: 'paid', invoice: '#INV-0987' },
    { date: '2025-02-01', amount: customer.mrr, status: customer.status === 'past_due' ? 'failed' : 'paid', invoice: '#INV-0934' },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
        <Link href="/admin" className="hover:text-slate-600">Admin</Link>
        <ChevronRight size={12} />
        <Link href="/admin/customers" className="hover:text-slate-600">Customers</Link>
        <ChevronRight size={12} />
        <span className="text-slate-700 font-medium">{customer.name}</span>
      </nav>

      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-5">
          <div className="w-16 h-16 rounded-xl bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] flex items-center justify-center text-white font-black text-2xl flex-shrink-0">
            {customer.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start gap-2 mb-1">
              <h2 className="text-xl font-black text-slate-900">{customer.name}</h2>
              <StatusBadge status={customer.status} />
              <StatusBadge status={customer.plan} />
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
              <span>{customer.email}</span>
              {customer.industry && <span>· {customer.industry}</span>}
              <span>· Joined {formatDate(customer.signupDate)}</span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Impersonate</button>
            <button onClick={() => setSuspendOpen(true)} className="px-4 py-2 text-sm font-medium rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors">Suspend</button>
          </div>
        </div>
      </div>

      {/* Three-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left — Quick Stats */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Financials</p>
            <QuickStat label="MRR" value={formatDollars(customer.mrr)} />
            <QuickStat label="Lifetime Revenue" value={formatDollars(customer.lifetimeRevenue)} />
            <QuickStat label="Lifetime Vendor Cost" value={formatDollars(customer.lifetimeVendorCost)} />
            <QuickStat label="Net Margin" value={formatDollars(margin)} highlight />
            <QuickStat label="Margin %" value={formatPct(marginPct)} highlight />
            <QuickStat label="Total Calls" value={customer.totalCalls.toLocaleString()} />
            <QuickStat label="Minutes (Month)" value={formatMinutes(customer.minutesThisMonth)} />
            <QuickStat label="Last Active" value={formatRelativeTime(customer.lastActivity)} />
          </div>
        </div>

        {/* Center — Tabs */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Tab Bar */}
            <div className="flex gap-0 border-b border-slate-200 overflow-x-auto">
              {TABS.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={cn('px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2',
                    activeTab === tab ? 'border-[#5B5FEF] text-[#5B5FEF]' : 'border-transparent text-slate-500 hover:text-slate-700'
                  )}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-5">
              {activeTab === 'Overview' && (
                <div className="space-y-5">
                  <Chart type="area" data={callsChartData} xKey="day" dataKeys={[{ key: 'Calls', label: 'Daily Calls', color: '#5B5FEF' }]} title="Calls per Day (Last 30 Days)" height={200} />
                  <div className="pt-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Plan Details</p>
                    <div className="flex gap-3">
                      <div className="flex-1 bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">Current Plan</p>
                        <p className="font-bold text-slate-800">{customer.plan}</p>
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">Renewal Date</p>
                        <p className="font-bold text-slate-800">{customer.renewalDate ?? '—'}</p>
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">Payment</p>
                        <p className="font-bold text-slate-800 text-xs">{customer.paymentMethod ?? '—'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Agents' && (
                <DataTable columns={agentCols} data={agents as unknown as Record<string, unknown>[]} emptyMessage="No agents for this customer." />
              )}

              {activeTab === 'Calls' && (
                <DataTable columns={callCols} data={calls as unknown as Record<string, unknown>[]} emptyMessage="No calls found." />
              )}

              {activeTab === 'Billing' && (
                <div className="space-y-5">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-800">{customer.plan} Plan</span>
                      <span className="text-lg font-black text-[#5B5FEF]">{formatDollars(customer.mrr)}<span className="text-xs font-normal text-slate-500">/mo</span></span>
                    </div>
                    <p className="text-xs text-slate-500">Renews on {customer.renewalDate ?? 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Payment History</p>
                    <div className="divide-y divide-slate-100">
                      {MOCK_PAYMENTS.map((p, i) => (
                        <div key={i} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="text-sm font-medium text-slate-700">{p.invoice}</p>
                            <p className="text-xs text-slate-400">{formatDate(p.date)}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-slate-800">{formatDollars(p.amount)}</span>
                            <StatusBadge status={p.status} />
                            {p.status === 'paid' ? (
                              <button className="text-[#5B5FEF] hover:underline text-xs flex items-center gap-1"><Download size={11} /> PDF</button>
                            ) : (
                              <button className="text-red-600 hover:underline text-xs font-medium">Retry</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Integrations' && (
                <div className="grid grid-cols-2 gap-3">
                  {MOCK_INTEGRATIONS.map(intg => (
                    <div key={intg.name} className="border border-slate-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-slate-800 text-sm">{intg.name}</span>
                        <span className={cn('w-2 h-2 rounded-full', intg.status === 'connected' ? 'bg-emerald-500' : intg.status === 'error' ? 'bg-red-500' : 'bg-slate-300')} />
                      </div>
                      <StatusBadge status={intg.status} />
                      <p className="text-xs text-slate-400 mt-2">Synced: {intg.lastSync}</p>
                      <button className="text-xs text-[#5B5FEF] hover:underline mt-1">
                        {intg.status === 'disconnected' ? 'Connect' : 'Configure'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Support' && (
                <div className="space-y-2">
                  {tickets.length === 0 ? (
                    <p className="text-center text-sm text-slate-400 py-8">No support tickets.</p>
                  ) : tickets.map(t => (
                    <div key={t.id} className="flex items-start gap-3 p-3 rounded-lg border border-slate-200">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800">{t.subject}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{formatDate(t.createdAt)} · {t.assignedTo ?? 'Unassigned'}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <StatusBadge status={t.priority} />
                        <StatusBadge status={t.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Audit' && (
                <div className="space-y-1">
                  {audits.map(a => (
                    <div key={a.id} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
                      <span className="text-xs text-slate-400 whitespace-nowrap">{formatRelativeTime(a.timestamp)}</span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-700 font-mono whitespace-nowrap">{a.action}</span>
                      <span className="text-xs text-slate-500 truncate">{a.actor}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right — Admin Actions */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Internal Notes</p>
            <textarea
              value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="Add internal notes…"
              rows={4}
              className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg resize-none focus:outline-none focus:border-[#5B5FEF] text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Quick Actions</p>
            <ActionButton label="Adjust Plan" icon={Package as React.ElementType} />
            <ActionButton label="Add Credit" icon={Plus} />
            <ActionButton label="Issue Refund" icon={Download} />
            <ActionButton label="Apply Discount Code" icon={Tag as React.ElementType} />
            <ActionButton label="Force Password Reset" icon={Edit3} />
            <ActionButton label="Manually Trigger Invoice" icon={ExternalLink} />
            <ActionButton label="Suspend Account" icon={XCircle} danger onClick={() => setSuspendOpen(true)} />
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={suspendOpen} onClose={() => setSuspendOpen(false)} onConfirm={() => setSuspendOpen(false)}
        title={`Suspend ${customer.name}?`}
        description="The account will immediately switch to read-only mode. The customer will receive an email notification. You can unsuspend at any time from this page."
        confirmLabel="Suspend Account" isDestructive
      />
    </div>
  )
}

// Quick import shims
function Package({ size, className }: { size?: number; className?: string }) {
  return <svg width={size ?? 16} height={size ?? 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
}
function Tag({ size, className }: { size?: number; className?: string }) {
  return <svg width={size ?? 16} height={size ?? 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
}
