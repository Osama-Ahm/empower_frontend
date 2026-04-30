'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Building2, CreditCard, Bell, Shield, Key, Save, Eye, EyeOff, TrendingUp } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MOCK_USER } from '@/lib/user-auth'
import { formatDate, formatDollars } from '@/lib/format'
import { cn } from '@/lib/utils'

const TABS = [
  { id: 'profile',  label: 'Profile',  icon: User },
  { id: 'company',  label: 'Company',  icon: Building2 },
  { id: 'billing',  label: 'Billing',  icon: CreditCard },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'api',      label: 'API & Webhooks', icon: Key },
  { id: 'notifications', label: 'Notifications', icon: Bell },
] as const

type TabId = typeof TABS[number]['id']

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="pb-4 border-b border-slate-200">
      <p className="text-sm font-bold text-slate-800">{title}</p>
      <p className="text-xs text-slate-500 mt-0.5">{description}</p>
    </div>
  )
}

function Field({
  label, value, type = 'text', placeholder, hint, disabled,
}: {
  label: string
  value?: string
  type?: string
  placeholder?: string
  hint?: string
  disabled?: boolean
}) {
  const [val, setVal] = useState(value ?? '')
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
      <input
        type={type}
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-colors',
          disabled
            ? 'bg-slate-50 text-slate-400 border-slate-100 cursor-not-allowed'
            : 'bg-white text-slate-800 border-slate-200'
        )}
      />
      {hint && <p className="text-[10px] text-slate-400 mt-1">{hint}</p>}
    </div>
  )
}

function SaveButton() {
  return (
    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-sm font-semibold hover:bg-indigo-600 transition-colors">
      <Save size={14} />
      Save Changes
    </button>
  )
}

function ProfileTab() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Personal Information" description="Update your name and contact details." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name" value={MOCK_USER.name} />
        <Field label="Email Address" value={MOCK_USER.email} type="email" />
      </div>
      <div className="pt-2">
        <SaveButton />
      </div>
    </div>
  )
}

function CompanyTab() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Company Details" description="Your business information as it appears on invoices and to support." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Company Name" value={MOCK_USER.companyName} />
        <Field label="Industry" value={MOCK_USER.industry} />
        <Field label="Country" value={MOCK_USER.country} />
        <Field label="Website" placeholder="https://acmecorp.com" />
      </div>
      <div className="pt-2">
        <SaveButton />
      </div>
    </div>
  )
}

function BillingTab() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Subscription" description="Your current plan and billing details." />

      {/* Plan Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Current Plan</p>
          <p className="text-xl font-black text-slate-900">{MOCK_USER.plan}</p>
          <StatusBadge status={MOCK_USER.status} className="mt-1" />
        </div>
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Monthly Cost</p>
          <p className="text-xl font-black text-slate-900">{formatDollars(MOCK_USER.mrr)}</p>
          <p className="text-xs text-slate-400 mt-1">Renews {MOCK_USER.renewalDate}</p>
        </div>
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 mb-1">Member Since</p>
          <p className="text-xl font-black text-slate-900">{formatDate(MOCK_USER.signupDate)}</p>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <p className="text-xs font-semibold text-slate-600 mb-2">Payment Method</p>
        <div className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 bg-white w-fit">
          <CreditCard size={18} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-700">{MOCK_USER.paymentMethod}</span>
          <button className="ml-4 text-xs text-[#5B5FEF] font-semibold hover:underline">Update</button>
        </div>
      </div>

      {/* Upgrade CTA */}
      <div className="flex items-center gap-4 p-4 rounded-xl border border-indigo-200 bg-indigo-50">
        <TrendingUp size={20} className="text-[#5B5FEF] flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-800">Upgrade to Scale</p>
          <p className="text-xs text-slate-500 mt-0.5">Get unlimited agents, white-label portal, and 6,000 included minutes.</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-[#5B5FEF] text-white text-xs font-semibold hover:bg-indigo-600 transition-colors flex-shrink-0">
          View Plans
        </button>
      </div>
    </div>
  )
}

function SecurityTab() {
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)

  return (
    <div className="space-y-6">
      <SectionHeader title="Password" description="Use a strong, unique password to protect your account." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Current Password</label>
          <div className="relative">
            <input
              type={showCurrent ? 'text' : 'password'}
              className="w-full px-3 py-2.5 pr-10 rounded-lg border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="••••••••"
            />
            <button
              onClick={() => setShowCurrent(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">New Password</label>
          <div className="relative">
            <input
              type={showNew ? 'text' : 'password'}
              className="w-full px-3 py-2.5 pr-10 rounded-lg border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="••••••••"
            />
            <button
              onClick={() => setShowNew(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>
      </div>
      <SaveButton />

      <div className="pt-4 border-t border-slate-200">
        <SectionHeader title="Two-Factor Authentication" description="Add an extra layer of security to your account." />
        <div className="flex items-center justify-between mt-4 p-4 rounded-xl border border-slate-200 bg-white max-w-md">
          <div>
            <p className="text-sm font-semibold text-slate-700">Authenticator App</p>
            <p className="text-xs text-slate-400 mt-0.5">Not configured</p>
          </div>
          <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-colors">
            Enable 2FA
          </button>
        </div>
      </div>
    </div>
  )
}

function APITab() {
  const [showKey, setShowKey] = useState(false)
  const mockApiKey = 'eak_live_xY3mPqR7nK2wL9vB4cT8sJ5fH0dA6eU1'
  const masked = 'eak_live_' + '•'.repeat(24)

  return (
    <div className="space-y-6">
      <SectionHeader title="API Key" description="Use this key to authenticate requests to the Empower AI 365 API." />
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3 max-w-xl">
        <code className="flex-1 text-xs text-slate-700 font-mono truncate">
          {showKey ? mockApiKey : masked}
        </code>
        <button
          onClick={() => setShowKey(s => !s)}
          className="text-slate-400 hover:text-slate-600 transition-colors"
        >
          {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
        <button className="text-xs text-[#5B5FEF] font-semibold hover:underline">
          Copy
        </button>
      </div>
      <button className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors">
        Regenerate API Key
      </button>

      <div className="pt-4 border-t border-slate-200">
        <SectionHeader title="Webhook URL" description="Empower AI 365 will POST call events to this URL." />
        <div className="mt-4 max-w-xl">
          <Field
            label="Endpoint URL"
            placeholder="https://your-server.com/webhooks/empower"
            hint="Must be a publicly reachable HTTPS endpoint."
          />
        </div>
        <div className="mt-4">
          <SaveButton />
        </div>
      </div>
    </div>
  )
}

function NotificationsTab() {
  const prefs = [
    { id: 'call_completed',    label: 'Call completed',        description: 'Every time an agent finishes a call' },
    { id: 'low_minutes',       label: 'Low minute quota',      description: 'When you reach 80% of your included minutes' },
    { id: 'integration_error', label: 'Integration errors',    description: 'When a connected integration fails to sync' },
    { id: 'hitl_flagged',      label: 'HITL items flagged',    description: 'When a call is added to your review queue' },
    { id: 'payment',           label: 'Payment & invoices',    description: 'Invoice issued, payment succeeded or failed' },
    { id: 'announcements',     label: 'Platform announcements', description: 'Updates and notices from the Empower team' },
  ]

  const [enabled, setEnabled] = useState(() =>
    Object.fromEntries(prefs.map(p => [p.id, p.id !== 'call_completed']))
  )

  return (
    <div className="space-y-6">
      <SectionHeader title="Email Notifications" description="Choose which events trigger an email to your registered address." />
      <div className="space-y-3 max-w-lg">
        {prefs.map(pref => (
          <div key={pref.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
            <div>
              <p className="text-sm font-semibold text-slate-700">{pref.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{pref.description}</p>
            </div>
            <button
              onClick={() => setEnabled(e => ({ ...e, [pref.id]: !e[pref.id] }))}
              className={cn(
                'relative w-10 h-5.5 rounded-full transition-colors flex-shrink-0',
                enabled[pref.id] ? 'bg-[#5B5FEF]' : 'bg-slate-200'
              )}
              style={{ height: '22px', width: '40px' }}
            >
              <span
                className={cn(
                  'absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform',
                  enabled[pref.id] ? 'translate-x-5' : 'translate-x-0.5'
                )}
                style={{ width: '18px', height: '18px' }}
              />
            </button>
          </div>
        ))}
      </div>
      <SaveButton />
    </div>
  )
}

const TAB_CONTENT: Record<TabId, React.ComponentType> = {
  profile:       ProfileTab,
  company:       CompanyTab,
  billing:       BillingTab,
  security:      SecurityTab,
  api:           APITab,
  notifications: NotificationsTab,
}

export function AppSettings() {
  const [activeTab, setActiveTab] = useState<TabId>('profile')
  const Content = TAB_CONTENT[activeTab]

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account, billing, and preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <nav className="flex-shrink-0 w-44 space-y-0.5">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left',
                activeTab === tab.id
                  ? 'bg-indigo-50 text-[#5B5FEF]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <tab.icon size={15} className={cn('flex-shrink-0', activeTab === tab.id ? 'text-[#5B5FEF]' : 'text-slate-400')} />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab Content */}
        <div className="flex-1 min-w-0">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
          >
            <Content />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
