'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings as SettingsIcon, Save } from 'lucide-react'

export function AdminSettings() {
  const [settings, setSettings] = useState({
    companyName: 'Techvera Global',
    supportEmail: 'support@techvera.global',
    apiRateLimit: '10000',
    maintenanceMode: false,
    autoScaling: true,
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Settings</h1>
        <p className="text-slate-500">Configure platform-wide settings</p>
      </motion.div>

      {/* General Settings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg border border-slate-200 p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">General</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
            <input
              type="text"
              value={settings.companyName}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </motion.div>

      {/* Performance Settings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-lg border border-slate-200 p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Performance</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">API Rate Limit (req/hour)</label>
            <input
              type="number"
              value={settings.apiRateLimit}
              onChange={(e) => setSettings({ ...settings, apiRateLimit: e.target.value })}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.autoScaling}
              onChange={(e) => setSettings({ ...settings, autoScaling: e.target.checked })}
              className="w-4 h-4"
            />
            <label className="text-sm font-medium text-slate-700">Enable Auto-Scaling</label>
          </div>
        </div>
      </motion.div>

      {/* System Settings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg border border-slate-200 p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-slate-900 mb-6">System</h2>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-slate-900">Maintenance Mode</h3>
            <p className="text-sm text-slate-500 mt-1">Temporarily disable platform for maintenance</p>
          </div>
          <button
            onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
            className={`relative inline-block w-12 h-7 rounded-full transition-colors ${
              settings.maintenanceMode ? 'bg-red-500' : 'bg-slate-300'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                settings.maintenanceMode ? 'translate-x-5' : ''
              }`}
            />
          </button>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Save size={18} />
          Save Changes
        </button>
        {saved && (
          <p className="text-sm text-green-600 mt-2">✓ Settings saved successfully</p>
        )}
      </motion.div>
    </div>
  )
}
