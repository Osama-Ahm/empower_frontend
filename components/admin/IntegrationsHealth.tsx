'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, XCircle, RefreshCw, ExternalLink } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { mockIntegrationErrors } from '@/lib/mock-data'

export function IntegrationsHealth() {
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1500)
  }

  const healthStats = {
    connected: mockIntegrationErrors.filter((i: any) => i.status === 'connected').length,
    error: mockIntegrationErrors.filter((i: any) => i.status === 'error').length,
    disconnected: mockIntegrationErrors.filter((i: any) => i.status === 'disconnected').length,
  }

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Integrations</h1>
        <p className="text-slate-500">Monitor and manage all connected third-party services</p>
      </motion.div>

      {/* Health Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-500" size={20} />
            <p className="text-sm text-slate-500">Connected</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{healthStats.connected}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="text-amber-500" size={20} />
            <p className="text-sm text-slate-500">Errors</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{healthStats.error}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="text-slate-400" size={20} />
            <p className="text-sm text-slate-500">Disconnected</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{healthStats.disconnected}</p>
        </div>
      </motion.div>

      {/* Integrations List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-slate-900">All Integrations</h2>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        <div className="space-y-3">
          {mockIntegrationErrors.map((integration: any) => (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-slate-900">{integration.type}</h3>
                    <StatusBadge status={integration.status} />
                  </div>
                  <p className="text-sm text-slate-500">{integration.customerName}</p>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <ExternalLink size={18} className="text-slate-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
