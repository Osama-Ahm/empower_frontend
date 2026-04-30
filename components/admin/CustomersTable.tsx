'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MoreHorizontal, Eye, UserX, Mail, Tag, Drama } from 'lucide-react'
import { DataTable, Column } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ConfirmationModal } from '@/components/shared/ConfirmationModal'
import { mockCustomers } from '@/lib/mock-data'
import { formatDollars, formatMinutes, formatRelativeTime, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Customer } from '@/types/admin'

const PLANS = ['Starter', 'Growth', 'Scale', 'Enterprise']
const STATUSES = ['active', 'trial', 'past_due', 'canceled', 'paused']

function ActionsMenu({ customer, onSuspend, onEmail }: { customer: Customer; onSuspend: () => void; onEmail: () => void }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  return (
    <div className="relative">
      <button onClick={() => setOpen(o => !o)} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
        <MoreHorizontal size={16} className="text-slate-400" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-8 z-20 bg-white border border-slate-200 rounded-xl shadow-lg py-1 w-48">
            {[
              { icon: Eye, label: 'View Details', action: () => { router.push(`/admin/customers/${customer.id}`); setOpen(false) } },
              { icon: Drama, label: 'Impersonate', action: () => { setOpen(false) } },
              { icon: UserX, label: 'Suspend Account', action: () => { onSuspend(); setOpen(false) }, danger: true },
              { icon: Mail, label: 'Send Email', action: () => { onEmail(); setOpen(false) } },
              { icon: Tag, label: 'Apply Discount', action: () => setOpen(false) },
            ].map(item => (
              <button key={item.label} onClick={item.action} className={cn('flex items-center gap-2.5 w-full px-3 py-2 text-sm hover:bg-slate-50 transition-colors', item.danger ? 'text-red-600' : 'text-slate-700')}>
                <item.icon size={14} /> {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function CustomersTable() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState<string[]>([])
  const [statusFilter, setStatusFilter] = useState<string[]>([])
  const [suspendTarget, setSuspendTarget] = useState<Customer | null>(null)
  const [emailTarget, setEmailTarget] = useState<Customer | null>(null)

  const filtered = useMemo(() => mockCustomers.filter(c => {
    const q = search.toLowerCase()
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    const matchPlan = planFilter.length === 0 || planFilter.includes(c.plan)
    const matchStatus = statusFilter.length === 0 || statusFilter.includes(c.status)
    return matchQ && matchPlan && matchStatus
  }), [search, planFilter, statusFilter])

  const columns: Column<Customer>[] = [
    { key: 'name', label: 'Organization', sortable: true, render: r => (
      <button onClick={() => router.push(`/admin/customers/${r.id}`)} className="font-semibold text-[#5B5FEF] hover:underline text-left">{r.name}</button>
    )},
    { key: 'email', label: 'Owner Email', sortable: true, render: r => <span className="text-slate-500 text-xs">{r.email}</span> },
    { key: 'plan', label: 'Plan', sortable: true, render: r => <StatusBadge status={r.plan} /> },
    { key: 'status', label: 'Status', sortable: true, render: r => <StatusBadge status={r.status} /> },
    { key: 'mrr', label: 'MRR', sortable: true, className: 'text-right', headerClassName: 'text-right', render: r => <span className="font-semibold text-slate-800">{formatDollars(r.mrr)}</span> },
    { key: 'minutesThisMonth', label: 'Minutes (Mo)', sortable: true, className: 'text-right', headerClassName: 'text-right', render: r => (
      <span className={cn('text-xs', r.minutesThisMonth / r.minutesIncluded > 0.9 ? 'text-red-600 font-semibold' : 'text-slate-600')}>
        {formatMinutes(r.minutesThisMonth)}
      </span>
    )},
    { key: 'lastActivity', label: 'Last Active', sortable: true, render: r => <span className="text-slate-400 text-xs">{formatRelativeTime(r.lastActivity)}</span> },
    { key: 'signupDate', label: 'Signed Up', sortable: true, render: r => <span className="text-slate-400 text-xs">{formatDate(r.signupDate)}</span> },
    { key: 'id', label: '', render: r => (
      <ActionsMenu customer={r} onSuspend={() => setSuspendTarget(r)} onEmail={() => setEmailTarget(r)} />
    )},
  ]

  const toggleFilter = (arr: string[], set: (v: string[]) => void, val: string) =>
    set(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Customers</h1>
        <p className="text-sm text-slate-500 mt-1">View and manage all {mockCustomers.length} platform customers</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg w-64 focus:outline-none focus:border-[#5B5FEF] text-slate-800 placeholder:text-slate-400"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {PLANS.map(p => (
            <button key={p} onClick={() => toggleFilter(planFilter, setPlanFilter, p)}
              className={cn('px-3 py-1.5 text-xs font-medium rounded-full border transition-colors',
                planFilter.includes(p) ? 'bg-[#5B5FEF] text-white border-[#5B5FEF]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              )}>
              {p}
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          {STATUSES.map(s => (
            <button key={s} onClick={() => toggleFilter(statusFilter, setStatusFilter, s)}
              className={cn('px-3 py-1.5 text-xs font-medium rounded-full border transition-colors capitalize',
                statusFilter.includes(s) ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              )}>
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>

        {(search || planFilter.length > 0 || statusFilter.length > 0) && (
          <button onClick={() => { setSearch(''); setPlanFilter([]); setStatusFilter([]) }} className="text-xs text-slate-400 hover:text-slate-700 underline">
            Clear filters
          </button>
        )}
        <span className="ml-auto text-xs text-slate-400">{filtered.length} results</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable
          columns={columns}
          data={filtered as unknown as Record<string, unknown>[]}
          onRowClick={row => router.push(`/admin/customers/${(row as unknown as Customer).id}`)}
          pageSize={20}
          rowClassName={(row) => {
            const c = row as unknown as Customer
            return c.status === 'past_due' ? 'bg-red-50/30' : ''
          }}
        />
      </div>

      <ConfirmationModal
        open={!!suspendTarget} onClose={() => setSuspendTarget(null)}
        onConfirm={() => setSuspendTarget(null)}
        title={`Suspend ${suspendTarget?.name}?`}
        description="This will lock the account to read-only immediately. The customer will not be able to make or receive calls. You can unsuspend at any time."
        confirmLabel="Suspend Account" isDestructive
      />

      {emailTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setEmailTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">
            <h3 className="text-base font-bold text-slate-900 mb-4">Email {emailTarget.name}</h3>
            <div className="space-y-3">
              <input defaultValue={emailTarget.email} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#5B5FEF]" />
              <input placeholder="Subject" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#5B5FEF]" />
              <textarea rows={4} placeholder="Message…" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#5B5FEF] resize-none" />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setEmailTarget(null)} className="flex-1 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={() => setEmailTarget(null)} className="flex-1 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-bold hover:bg-[#4a4dd4]">Send Email</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
