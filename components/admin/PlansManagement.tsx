'use client'

import { useState } from 'react'
import { mockPlans } from '@/lib/mock-data'
import type { Plan } from '@/types/admin'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { formatDollars } from '@/lib/format'
import { CheckCircle, XCircle, X, Plus, Edit2, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Toggle {
  value: boolean
  onChange: (v: boolean) => void
}

function Toggle({ value, onChange }: Toggle) {
  return (
    <div
      onClick={() => onChange(!value)}
      className={cn(
        'relative w-10 h-6 rounded-full cursor-pointer transition-colors duration-200 flex items-center',
        value ? 'bg-[#5B5FEF]' : 'bg-slate-200'
      )}
    >
      <span
        className={cn(
          'absolute w-4 h-4 bg-white rounded-full shadow transition-transform duration-200',
          value ? 'translate-x-5' : 'translate-x-1'
        )}
      />
    </div>
  )
}

type FeatureKey = keyof Plan['features']
const FEATURE_LABELS: { key: FeatureKey; label: string }[] = [
  { key: 'crmIntegration', label: 'CRM Integration' },
  { key: 'multilingual', label: 'Multilingual' },
  { key: 'hitlReview', label: 'HITL Review' },
  { key: 'calendarBooking', label: 'Calendar Booking' },
  { key: 'outboundCampaigns', label: 'Outbound Campaigns' },
  { key: 'whiteLabel', label: 'White-label' },
]

interface EditForm {
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  includedMinutes: number
  overageRate: number
  maxConcurrentCalls: number
  maxAgents: number
  maxKnowledgeBases: number
  maxPhoneNumbers: number
  features: Plan['features']
  isPublic: boolean
  isActive: boolean
}

const defaultForm: EditForm = {
  name: '',
  description: '',
  monthlyPrice: 0,
  annualPrice: 0,
  includedMinutes: 500,
  overageRate: 15,
  maxConcurrentCalls: 5,
  maxAgents: 1,
  maxKnowledgeBases: 1,
  maxPhoneNumbers: 1,
  features: {
    crmIntegration: false,
    multilingual: false,
    hitlReview: false,
    calendarBooking: true,
    outboundCampaigns: false,
    whiteLabel: false,
  },
  isPublic: true,
  isActive: true,
}

function planToForm(plan: Plan): EditForm {
  return {
    name: plan.name,
    description: plan.description,
    monthlyPrice: plan.monthlyPrice / 100,
    annualPrice: plan.annualPrice / 100,
    includedMinutes: plan.includedMinutes,
    overageRate: plan.overageRate,
    maxConcurrentCalls: plan.maxConcurrentCalls,
    maxAgents: plan.maxAgents,
    maxKnowledgeBases: plan.maxKnowledgeBases,
    maxPhoneNumbers: plan.maxPhoneNumbers,
    features: { ...plan.features },
    isPublic: plan.isPublic,
    isActive: plan.isActive,
  }
}

export function PlansManagement() {
  const [plans, setPlans] = useState<Plan[]>(mockPlans)
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [form, setForm] = useState<EditForm>(defaultForm)

  const openEdit = (plan: Plan) => {
    setEditingPlan(plan)
    setForm(planToForm(plan))
  }

  const openCreate = () => {
    setEditingPlan(null)
    setForm(defaultForm)
    setCreateOpen(true)
  }

  const closeModal = () => {
    setEditingPlan(null)
    setCreateOpen(false)
  }

  const handleSave = () => {
    if (editingPlan) {
      setPlans(prev => prev.map(p => p.id === editingPlan.id ? {
        ...p,
        description: form.description,
        monthlyPrice: Math.round(form.monthlyPrice * 100),
        annualPrice: Math.round(form.annualPrice * 100),
        includedMinutes: form.includedMinutes,
        overageRate: form.overageRate,
        maxConcurrentCalls: form.maxConcurrentCalls,
        maxAgents: form.maxAgents,
        maxKnowledgeBases: form.maxKnowledgeBases,
        maxPhoneNumbers: form.maxPhoneNumbers,
        features: { ...form.features },
        isPublic: form.isPublic,
        isActive: form.isActive,
      } : p))
    }
    closeModal()
  }

  const handleDelete = (planId: string) => {
    setPlans(prev => prev.filter(p => p.id !== planId))
  }

  const togglePlanPublic = (planId: string) => {
    setPlans(prev => prev.map(p => p.id === planId ? { ...p, isPublic: !p.isPublic } : p))
  }

  const togglePlanActive = (planId: string) => {
    setPlans(prev => prev.map(p => p.id === planId ? { ...p, isActive: !p.isActive } : p))
  }

  const isOpen = editingPlan !== null || createOpen

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Plans Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage subscription plans, pricing, and features</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-[#4a4dd4] transition-colors"
        >
          <Plus size={15} />
          New Plan
        </button>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {plans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
            {/* Name + Badge */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
              <StatusBadge status={plan.name.toLowerCase()} />
            </div>

            {/* Price */}
            <div className="text-sm text-slate-600">
              <span className="font-semibold text-slate-900 text-base">
                {plan.monthlyPrice > 0 ? formatDollars(plan.monthlyPrice / 100) : 'Custom'}
              </span>
              {plan.monthlyPrice > 0 && <span className="text-slate-400">/mo</span>}
              {plan.annualPrice > 0 && (
                <span className="text-slate-400 ml-2 text-xs">
                  · {formatDollars(plan.annualPrice / 100)}/mo annual
                </span>
              )}
            </div>

            {/* Key Metrics */}
            <div className="space-y-1 text-xs text-slate-600">
              <div>{plan.includedMinutes > 0 ? `${plan.includedMinutes.toLocaleString()} min included` : 'Unlimited minutes'}</div>
              <div>{plan.maxConcurrentCalls > 0 ? `${plan.maxConcurrentCalls} concurrent calls` : 'Unlimited concurrent calls'}</div>
              <div>{plan.maxAgents > 0 ? `${plan.maxAgents} agent${plan.maxAgents !== 1 ? 's' : ''}` : 'Unlimited agents'}</div>
            </div>

            {/* Features */}
            <div className="space-y-1">
              {FEATURE_LABELS.map(({ key, label }) => (
                <div key={key} className="flex items-center gap-2 text-xs">
                  {plan.features[key]
                    ? <CheckCircle size={13} className="text-emerald-500 shrink-0" />
                    : <XCircle size={13} className="text-slate-300 shrink-0" />
                  }
                  <span className={plan.features[key] ? 'text-slate-700' : 'text-slate-400'}>{label}</span>
                </div>
              ))}
            </div>

            {/* Subscriber count */}
            <div className="text-xs text-slate-500 font-medium">
              {plan.subscriberCount ?? 0} subscriber{(plan.subscriberCount ?? 0) !== 1 ? 's' : ''}
            </div>

            {/* Toggle Row */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-medium">Public</span>
                <Toggle value={plan.isPublic} onChange={() => togglePlanPublic(plan.id)} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-medium">Active</span>
                <Toggle value={plan.isActive} onChange={() => togglePlanActive(plan.id)} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => openEdit(plan)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Edit2 size={12} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(plan.id)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-600 border border-red-200 text-xs font-medium hover:bg-red-100 transition-colors"
              >
                <Trash2 size={12} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Create Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 z-10 max-h-[90vh] overflow-y-auto">
            <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
            <h2 className="text-lg font-bold text-slate-900 mb-5">
              {editingPlan ? `Edit Plan — ${editingPlan.name}` : 'Create New Plan'}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Plan Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Monthly Price ($)</label>
                  <input
                    type="number"
                    value={form.monthlyPrice}
                    onChange={e => setForm(f => ({ ...f, monthlyPrice: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Annual Price ($)</label>
                  <input
                    type="number"
                    value={form.annualPrice}
                    onChange={e => setForm(f => ({ ...f, annualPrice: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Included Minutes</label>
                  <input
                    type="number"
                    value={form.includedMinutes}
                    onChange={e => setForm(f => ({ ...f, includedMinutes: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Overage Rate (¢/min)</label>
                  <input
                    type="number"
                    value={form.overageRate}
                    onChange={e => setForm(f => ({ ...f, overageRate: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Max Concurrent Calls</label>
                  <input
                    type="number"
                    value={form.maxConcurrentCalls}
                    onChange={e => setForm(f => ({ ...f, maxConcurrentCalls: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Max Agents</label>
                  <input
                    type="number"
                    value={form.maxAgents}
                    onChange={e => setForm(f => ({ ...f, maxAgents: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Max Knowledge Bases</label>
                  <input
                    type="number"
                    value={form.maxKnowledgeBases}
                    onChange={e => setForm(f => ({ ...f, maxKnowledgeBases: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Max Phone Numbers</label>
                  <input
                    type="number"
                    value={form.maxPhoneNumbers}
                    onChange={e => setForm(f => ({ ...f, maxPhoneNumbers: +e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
                  />
                </div>
              </div>

              {/* Feature Checkboxes */}
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Features</p>
                <div className="grid grid-cols-2 gap-2">
                  {FEATURE_LABELS.map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.features[key]}
                        onChange={e => setForm(f => ({
                          ...f,
                          features: { ...f.features, [key]: e.target.checked },
                        }))}
                        className="accent-[#5B5FEF]"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 font-medium">Is Public</span>
                  <Toggle value={form.isPublic} onChange={v => setForm(f => ({ ...f, isPublic: v }))} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 font-medium">Is Active</span>
                  <Toggle value={form.isActive} onChange={v => setForm(f => ({ ...f, isActive: v }))} />
                </div>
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
