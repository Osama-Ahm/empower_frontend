'use client'

import { useState } from 'react'
import { mockCoupons } from '@/lib/mock-data'
import type { Coupon } from '@/types/admin'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { DataTable } from '@/components/shared/DataTable'
import type { Column } from '@/components/shared/DataTable'
import { formatDate } from '@/lib/format'
import { Plus, Edit2, Trash2, X } from 'lucide-react'

function formatAmount(coupon: Coupon): string {
  if (coupon.discountType === 'percentage') return `${coupon.discountAmount}%`
  if (coupon.discountType === 'dollar') return `$${coupon.discountAmount}`
  return `${coupon.discountAmount} days`
}

function formatUsage(coupon: Coupon): string {
  const limit = coupon.usageLimit === 0 ? '∞' : String(coupon.usageLimit)
  return `${coupon.usageCount}/${limit}`
}

type CouponRow = Coupon & { _actions?: string }

interface EditForm {
  code: string
  discountType: Coupon['discountType']
  discountAmount: number
  usageLimit: number
  validFrom: string
  validUntil: string
  description: string
}

const defaultForm: EditForm = {
  code: '',
  discountType: 'percentage',
  discountAmount: 0,
  usageLimit: 0,
  validFrom: '',
  validUntil: '',
  description: '',
}

export function CouponsManagement() {
  const [coupons, setCoupons] = useState<Coupon[]>(mockCoupons)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null)
  const [form, setForm] = useState<EditForm>(defaultForm)

  const openCreate = () => {
    setEditingCoupon(null)
    setForm(defaultForm)
    setModalOpen(true)
  }

  const openEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon)
    setForm({
      code: coupon.code,
      discountType: coupon.discountType,
      discountAmount: coupon.discountAmount,
      usageLimit: coupon.usageLimit,
      validFrom: coupon.validFrom.split('T')[0],
      validUntil: coupon.validUntil.split('T')[0],
      description: coupon.description ?? '',
    })
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingCoupon(null)
  }

  const handleSave = () => {
    if (editingCoupon) {
      setCoupons(prev => prev.map(c => c.id === editingCoupon.id ? {
        ...c,
        code: form.code.toUpperCase(),
        discountType: form.discountType,
        discountAmount: form.discountAmount,
        usageLimit: form.usageLimit,
        validFrom: form.validFrom,
        validUntil: form.validUntil,
        description: form.description,
      } : c))
    } else {
      const newCoupon: Coupon = {
        id: `coupon-${Date.now()}`,
        code: form.code.toUpperCase(),
        discountType: form.discountType,
        discountAmount: form.discountAmount,
        usageLimit: form.usageLimit,
        usageCount: 0,
        validFrom: form.validFrom,
        validUntil: form.validUntil,
        status: 'active',
        description: form.description,
      }
      setCoupons(prev => [...prev, newCoupon])
    }
    closeModal()
  }

  const handleDelete = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id))
  }

  const columns: Column<CouponRow>[] = [
    {
      key: 'code',
      label: 'Code',
      sortable: true,
      render: (row) => (
        <span className="font-mono font-bold text-slate-900 text-sm tracking-wider">{row.code}</span>
      ),
    },
    {
      key: 'discountType',
      label: 'Type',
      render: (row) => <StatusBadge status={row.discountType} />,
    },
    {
      key: 'discountAmount',
      label: 'Amount',
      render: (row) => <span className="text-sm font-semibold text-slate-700">{formatAmount(row)}</span>,
    },
    {
      key: 'usageCount',
      label: 'Usage',
      render: (row) => (
        <span className="text-sm text-slate-600 font-mono">{formatUsage(row)}</span>
      ),
    },
    {
      key: 'validUntil',
      label: 'Valid Until',
      sortable: true,
      render: (row) => (
        <span className="text-sm text-slate-500">{row.validUntil ? formatDate(row.validUntil) : '—'}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: '_actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); openEdit(row) }}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleDelete(row.id) }}
            className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Coupons & Discounts</h1>
          <p className="text-sm text-slate-500 mt-1">Create and manage promotional codes and discounts</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-[#4a4dd4] transition-colors"
        >
          <Plus size={15} />
          Create Coupon
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <DataTable<CouponRow>
          columns={columns}
          data={coupons as unknown as CouponRow[]}
          pageSize={20}
          emptyMessage="No coupons found"
        />
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 z-10">
            <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
            <h2 className="text-lg font-bold text-slate-900 mb-5">
              {editingCoupon ? 'Edit Coupon' : 'Create Coupon'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">Coupon Code</label>
                <input
                  type="text"
                  value={form.code}
                  onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))}
                  placeholder="e.g. SAVE50"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30 font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Discount Type</label>
                  <select
                    value={form.discountType}
                    onChange={e => setForm(f => ({ ...f, discountType: e.target.value as Coupon['discountType'] }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  >
                    <option value="percentage">Percentage Off</option>
                    <option value="dollar">Dollar Amount</option>
                    <option value="free-trial">Days Free Trial</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    {form.discountType === 'percentage' ? 'Percentage (%)' :
                      form.discountType === 'dollar' ? 'Dollar Amount ($)' : 'Days'}
                  </label>
                  <input
                    type="number"
                    value={form.discountAmount}
                    onChange={e => setForm(f => ({ ...f, discountAmount: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">
                  Usage Limit <span className="text-slate-400 font-normal">(0 = {'∞'} unlimited)</span>
                </label>
                <input
                  type="number"
                  value={form.usageLimit}
                  onChange={e => setForm(f => ({ ...f, usageLimit: +e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Valid From</label>
                  <input
                    type="date"
                    value={form.validFrom}
                    onChange={e => setForm(f => ({ ...f, validFrom: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Valid Until</label>
                  <input
                    type="date"
                    value={form.validUntil}
                    onChange={e => setForm(f => ({ ...f, validUntil: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30 resize-none"
                  placeholder="Internal description for this coupon..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-[#4a4dd4] transition-colors">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
